import ts from 'typescript';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
const base = new URL('../../../../../', import.meta.url).pathname;
const output = new URL('.', import.meta.url).pathname;
const inventory = JSON.parse(fs.readFileSync(base + 'Velora-new/audit/velora-old-migration/inventory.json'));
function literal(node, source) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (node.kind === ts.SyntaxKind.NullKeyword) return null;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(n => literal(n, source));
  if (ts.isObjectLiteralExpression(node)) return Object.fromEntries(node.properties.map(p => {
    if (!ts.isPropertyAssignment(p)) throw new Error('Unsupported object property: ' + p.getText(source));
    return [p.name.text ?? p.name.getText(source), literal(p.initializer, source)];
  }));
  return { sourceExpression: node.getText(source), executed: false };
}
const extracted = [];
for (const item of inventory.old_section_components) {
  const raw = fs.readFileSync(base + item.file, 'utf8');
  const source = ts.createSourceFile(item.file, raw, ts.ScriptTarget.Latest, true, ts.ScriptKind.JSX);
  const wanted = new Set(item.declarations.map(d => d.name));
  const declarations = {};
  function visit(n) {
    if (ts.isVariableDeclaration(n) && wanted.has(n.name.getText(source)) && n.initializer) declarations[n.name.getText(source)] = literal(n.initializer, source);
    ts.forEachChild(n, visit);
  }
  visit(source);
  if (Object.keys(declarations).length !== wanted.size) throw new Error('Missing declaration: ' + item.file);
  extracted.push({ source: item.file, sha256: crypto.createHash('sha256').update(raw).digest('hex'), declarations });
}
const services = extracted.find(x => x.source.endsWith('/Services.jsx')).declarations.fallbackCategories;
const projects = extracted.find(x => x.source.endsWith('/Portfolio.jsx')).declarations.fallbackProjects;
const posts = extracted.find(x => x.source.endsWith('/Blog.jsx')).declarations.fallbackPosts;
if (services.flatMap(x => x.services).length !== 16 || projects.length !== 17 || posts.length !== 3) throw new Error('Source count mismatch');
fs.writeFileSync(output + 'old-source-values.json', JSON.stringify(extracted, null, 2));
const db = JSON.parse(fs.readFileSync(base + 'Velora-new/audit/velora-old-migration/database-readonly.json'));
const rows = {};
for (const table of ['categories','services','featured_products','product_benefits','portfolio_projects','testimonials','blog_posts','faqs','about_content','founder','workflow_steps','legalitas','site_settings','page_sections']) {
  rows[table] = JSON.parse(execFileSync('psql',['-d','velora_new','-Atqc',`SELECT COALESCE(json_agg(t),'[]'::json) FROM (SELECT * FROM ${table} ORDER BY 1) t`], { encoding: 'utf8' }));
}
fs.writeFileSync(output + 'new-public-content-before.json', JSON.stringify(rows, null, 2));
const sources = { categories:'Services',services:'Services',featured_products:'FeaturedProduct',product_benefits:'FeaturedProduct',portfolio_projects:'Portfolio',testimonials:'Testimonials',blog_posts:'Blog',faqs:'FAQ',about_content:'About',founder:'Founder',workflow_steps:'Workflow',legalitas:'Legalitas',site_settings:'MG002',page_sections:'manual new' };
fs.writeFileSync(output + 'entity-manifest.json', JSON.stringify(Object.entries(sources).map(([table, source]) => ({ table, source, targetFields: db.columns[table], preservedKeys: rows[table].map(r => ({ id:r.id, slug:r.slug, key:r.key, setting_key:r.setting_key, menu_key:r.menu_key, section_key:r.section_key })), policy:'Per active task compare source field values against new-public-content-before.json and current DB; preserve unrelated/manual values. Do not run seed. Source expressions are marked, never evaluated.' })), null, 2));
console.log('Source extracted without evaluation: 12 components, 16 services, 17 projects, 3 teasers; 14 public entity baselines.');
