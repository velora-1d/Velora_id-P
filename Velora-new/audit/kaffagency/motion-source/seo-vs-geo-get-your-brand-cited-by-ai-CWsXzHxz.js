const e={html:`<p><strong>The short answer: SEO gets your website found and ranked on Google, while GEO (Generative Engine Optimization) gets your content picked and cited when ChatGPT, Perplexity, Gemini or Google AI Overviews put together an answer.</strong> One does not replace the other. GEO sits on top of SEO: a page that search engines have not indexed and do not trust is very unlikely to be quoted by an AI engine.</p>
<p>This article covers the difference, the steps you can take on your company website right away, how to check whether AI answers already mention your brand, and what we learned doing this for the Kaff brand itself.</p>
<h2 id="what-are-seo-and-geo">What are SEO and GEO?</h2>
<p><strong>SEO (Search Engine Optimization)</strong> is the work of getting your pages to show up in search results for the keywords your prospects type. The yardsticks are familiar: rankings, clicks and leads from organic search.</p>
<p><strong>GEO (Generative Engine Optimization)</strong> is the work of making your content the source an AI engine draws on when it answers a question. The yardstick shifts from &quot;what position are we in?&quot; to &quot;is our brand named and linked in the AI&#39;s answer?&quot;</p>
<div class="table-wrap"><table>
<thead>
<tr>
<th></th>
<th>SEO</th>
<th>GEO</th>
</tr>
</thead>
<tbody><tr>
<td>Goal</td>
<td>Rankings and clicks in search results</td>
<td>Being named and cited in AI answers</td>
</tr>
<tr>
<td>Where it shows</td>
<td>Google&#39;s list of results</td>
<td>Google AI Overviews, AI Mode, ChatGPT, Perplexity, Gemini</td>
</tr>
<tr>
<td>What gets judged</td>
<td>Relevance, quality, backlinks, technical health</td>
<td>Clear answers, checkable facts, source credibility</td>
</tr>
<tr>
<td>Success metric</td>
<td>Rankings, organic traffic, leads</td>
<td>How often you&#39;re cited, AI referral traffic, brand mentions</td>
</tr>
</tbody></table>
</div><h2 id="why-geo-still-needs-seo">Why GEO still needs SEO</h2>
<p>Many people treat GEO as &quot;the new SEO&quot; that can be done without SEO basics. It is the other way around. <a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noopener">Google Search Central&#39;s page on AI features</a> states that SEO best practices remain relevant for AI Overviews and AI Mode, and that there are no additional requirements or special optimizations needed to appear there. The baseline is the same as for regular results: the page must be indexed and eligible to show with a snippet.</p>
<p>ChatGPT works on a similar logic. According to <a href="https://developers.openai.com/api/docs/bots" target="_blank" rel="noopener">OpenAI&#39;s crawler documentation</a>, a site that wants to appear in ChatGPT search answers needs to allow the OAI-SearchBot crawler.</p>
<p>So the order of work is:</p>
<ol>
<li>The page can be crawled and indexed.</li>
<li>The page is judged relevant and high quality for its topic.</li>
<li>Only then does the way you write decide whether your passage is the one that gets cited.</li>
</ol>
<h2 id="what-makes-content-get-cited-by-ai-engines">What makes content get cited by AI engines</h2>
<p>The study <a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener"><em>GEO: Generative Engine Optimization</em></a> (Aggarwal et al., KDD 2024) tested different writing approaches and their effect on visibility in AI answers. Its finding: adding <strong>source citations, quotations and statistics</strong> can lift a page&#39;s visibility by up to about 40%, while keyword stuffing does not help.</p>
<p>The patterns we apply to every article, in line with that research:</p>
<ul>
<li><strong>Answer first.</strong> If the answer only shows up in the fourth paragraph, the odds of being cited are low.</li>
<li><strong>Checkable facts.</strong> Numbers, dates, named standards and clear sources are easier to trust.</li>
<li><strong>Your own data.</strong> Campaign results or customer surveys can only be cited from you.</li>
<li><strong>A clear author and date.</strong> Without them, credibility and freshness are hard to judge.</li>
<li><strong>Clean structure.</strong> Question-style headings, lists and tables make it easy for an AI engine to lift the right passage.</li>
</ul>
<h2 id="7-practical-steps-for-a-company-website">7 practical steps for a company website</h2>
<h3 id="1-make-sure-content-loads-without-javascript">1. Make sure content loads without JavaScript</h3>
<p>Some crawlers do not run JavaScript, so a site whose content only appears in the browser can look empty to them. Render key pages on the server or <em>prerender</em> them into static HTML. If your site needs rebuilding, the <a href="https://kafflabs.com/">Kaff Labs</a> team handles website development.</p>
<h3 id="2-answer-one-question-per-article">2. Answer one question per article</h3>
<p>Pick one real question prospects ask and answer it in the first two sentences. The best list of questions usually comes from your sales team and the people answering your WhatsApp.</p>
<h3 id="3-build-a-topic-cluster-not-random-posts">3. Build a topic cluster, not random posts</h3>
<p>Write several related articles around one theme and connect them with internal links to your service pages. This helps search engines understand that your site knows the topic.</p>
<h3 id="4-add-data-and-sources">4. Add data and sources</h3>
<p>Every number should link to a source. Your own data is stronger still, with client permission or in anonymised form.</p>
<h3 id="5-use-structured-data-as-part-of-normal-seo">5. Use structured data as part of normal SEO</h3>
<p><code>BlogPosting</code>, <code>FAQPage</code> and <code>Organization</code> schema help engines understand the author, date and content of a page. But <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener">Google&#39;s guide to optimizing for generative AI features</a> makes clear you don&#39;t need special markup or new files such as <code>llms.txt</code> for Google&#39;s AI features; Google Search ignores those files.</p>
<h3 id="6-refresh-old-articles-on-a-schedule">6. Refresh old articles on a schedule</h3>
<p>Review them every three to six months: update the numbers, examples, sources and the &quot;updated&quot; date.</p>
<h3 id="7-build-your-reputation-beyond-your-website">7. Build your reputation beyond your website</h3>
<p>AI engines also read what other sources say about you: Google reviews, business directories, press coverage and social media conversations. Consistent names, addresses and business descriptions across every channel matter too.</p>
<h2 id="how-to-check-whether-ai-answers-mention-your-brand">How to check whether AI answers mention your brand</h2>
<p>No single tool measures every AI engine at once, so tracking comes from several angles:</p>
<div class="table-wrap"><table>
<thead>
<tr>
<th>What to track</th>
<th>How</th>
</tr>
</thead>
<tbody><tr>
<td>Google AI Overviews and AI Mode</td>
<td>Search Console&#39;s Performance report already includes traffic from AI features under the &quot;Web&quot; search type</td>
</tr>
<tr>
<td>ChatGPT, Gemini, Perplexity</td>
<td>A fixed list of 5–10 prospect questions, asked once a month, noting which brands and sources are named</td>
</tr>
<tr>
<td>Referral traffic from AI</td>
<td>The traffic sources report in your analytics, filtered for referrals from AI service domains</td>
</tr>
<tr>
<td>New questions</td>
<td>Long, question-style queries in Search Console often show how people phrase things to AI</td>
</tr>
</tbody></table>
</div><p>Use the same questions every month and note the date. AI answers shift, so what matters is the month-to-month trend, not a single screenshot.</p>
<h2 id="from-our-work-at-kaff">From our work at Kaff</h2>
<p>We also run GEO for the Kaff brand itself. Three things we do and have learned:</p>
<ul>
<li><strong>The site is rendered as static HTML.</strong> Every article on kaffagency.com is prerendered with <code>BlogPosting</code> schema and <code>FAQPage</code> schema generated automatically from the Q&amp;A section, so crawlers that don&#39;t run JavaScript still read the full content.</li>
<li><strong>An AI citation check at the start of every month.</strong> We use a fixed list of five core service queries. Our first check, in early November 2026, showed Kaff did not yet appear in the results for those queries; agency directories, listicles and other agencies&#39; sites did. The tool we used could not show AI summaries either, so we logged those results as they were, as a starting point rather than as AI citation data. The lesson: directory profiles and reviews outside your website help decide who shows up, not just articles.</li>
<li><strong>Articles are updated based on Search Console.</strong> This version adds the tracking section and the ChatGPT ads FAQ because Search Console showed questions like &quot;cara agar brand disebut di ChatGPT&quot; (&quot;how to get a brand mentioned in ChatGPT&quot;) landing on the Indonesian version of this article, which the original did not answer.</li>
</ul>
<h2 id="mistakes-to-avoid">Mistakes to avoid</h2>
<p><strong>Mass-producing unedited AI articles.</strong> Google&#39;s AI optimization guide asks for people-first, non-commodity content and warns against creating pages just to manipulate AI responses.</p>
<p><strong>Only writing &quot;what is...&quot; articles.</strong> Definition questions are increasingly answered by AI directly. The articles that keep their value cover how-tos, comparisons and business decisions.</p>
<p><strong>Blocking AI crawlers without telling them apart.</strong> At OpenAI, GPTBot is used for model training while OAI-SearchBot powers ChatGPT search, and the two settings are independent. You can opt out of training without shutting yourself out of ChatGPT search. For Google, AI Overviews follow the normal Googlebot rules.</p>
<h2 id="frequently-asked-questions">Frequently asked questions</h2>
<h3 id="is-seo-still-relevant-now-that-ai-overviews-exist">Is SEO still relevant now that AI Overviews exist?</h3>
<p>Yes. Google says SEO best practices still apply to AI Overviews and AI Mode, so pages that are strong on SEO remain the main candidates to be cited.</p>
<h3 id="do-my-website-and-seo-content-affect-ads-in-chatgpt">Do my website and SEO content affect ads in ChatGPT?</h3>
<p>Not the answers. <a href="https://openai.com/index/our-approach-to-advertising-and-expanding-access/" target="_blank" rel="noopener">OpenAI states</a> that ads do not influence ChatGPT&#39;s answers; ads are labeled and kept separate from the organic answer. When announced in January 2026, the ad test was planned only for logged-in adult users on the Free and Go tiers in the United States. The part that touches your website is an ad&#39;s landing page, which the OAI-AdsBot crawler checks for ad policy compliance. So SEO and GEO improve your chances of being mentioned in answers, while ads are a separate channel.</p>
<h3 id="do-i-need-an-llms-txt-file">Do I need an llms.txt file?</h3>
<p>Not for Google. Google&#39;s guide says such files aren&#39;t needed and that Google Search ignores them. You can keep one for other services, but it is no substitute for the basics: clear content and indexed pages.</p>
<h3 id="how-long-until-seo-and-geo-show-results">How long until SEO and GEO show results?</h3>
<p>There is no fixed timeline. A new domain usually needs a few months of consistent content before organic traffic and AI mentions start to show; a long-trusted domain can move faster.</p>
<h3 id="can-we-write-articles-with-help-from-ai">Can we write articles with help from AI?</h3>
<p>Yes, as long as a human edits the result, checks the facts and makes sure it adds real value for readers. What gets judged is how useful the content is, not the tool used to make it.</p>
<h2 id="conclusion">Conclusion</h2>
<p>SEO makes sure your website gets found. GEO makes sure your brand gets mentioned when people ask AI. Both demand the same thing: content that answers real questions, rests on facts, is well structured and is tracked regularly.</p>
<p>If you are weighing outside help, read <a href="/en/blog/how-to-choose-a-geo-provider">how to choose a GEO provider</a> before you hire. For Jakarta companies that need a creative team and content management in one place, see Kaff Agency&#39;s <a href="/en/creative-agency-jakarta">creative agency in Jakarta</a> service.</p>
<p><strong>Sources:</strong></p>
<ul>
<li><a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noopener">Google Search Central: AI features and your website</a></li>
<li><a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener">Google Search Central: Optimizing your website for generative AI features on Google Search</a></li>
<li><a href="https://developers.openai.com/api/docs/bots" target="_blank" rel="noopener">OpenAI: Overview of OpenAI Crawlers</a></li>
<li><a href="https://openai.com/index/our-approach-to-advertising-and-expanding-access/" target="_blank" rel="noopener">OpenAI: Our approach to advertising and expanding access to ChatGPT</a></li>
<li><a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener">Aggarwal et al., <em>GEO: Generative Engine Optimization</em> (arXiv)</a></li>
</ul>
`,toc:[{id:"what-are-seo-and-geo",text:"What are SEO and GEO?"},{id:"why-geo-still-needs-seo",text:"Why GEO still needs SEO"},{id:"what-makes-content-get-cited-by-ai-engines",text:"What makes content get cited by AI engines"},{id:"7-practical-steps-for-a-company-website",text:"7 practical steps for a company website"},{id:"how-to-check-whether-ai-answers-mention-your-brand",text:"How to check whether AI answers mention your brand"},{id:"from-our-work-at-kaff",text:"From our work at Kaff"},{id:"mistakes-to-avoid",text:"Mistakes to avoid"},{id:"frequently-asked-questions",text:"Frequently asked questions"},{id:"conclusion",text:"Conclusion"}],faqs:[{q:"Is SEO still relevant now that AI Overviews exist?",a:"Yes. Google says SEO best practices still apply to AI Overviews and AI Mode, so pages that are strong on SEO remain the main candidates to be cited."},{q:"Do my website and SEO content affect ads in ChatGPT?",a:"Not the answers. OpenAI states that ads do not influence ChatGPT's answers; ads are labeled and kept separate from the organic answer. When announced in January 2026, the ad test was planned only for logged-in adult users on the Free and Go tiers in the United States. The part that touches your website is an ad's landing page, which the OAI-AdsBot crawler checks for ad policy compliance. So SEO and GEO improve your chances of being mentioned in answers, while ads are a separate channel."},{q:"Do I need an llms.txt file?",a:"Not for Google. Google's guide says such files aren't needed and that Google Search ignores them. You can keep one for other services, but it is no substitute for the basics: clear content and indexed pages."},{q:"How long until SEO and GEO show results?",a:"There is no fixed timeline. A new domain usually needs a few months of consistent content before organic traffic and AI mentions start to show; a long-trusted domain can move faster."},{q:"Can we write articles with help from AI?",a:"Yes, as long as a human edits the result, checks the facts and makes sure it adds real value for readers. What gets judged is how useful the content is, not the tool used to make it."}]};export{e as default};
