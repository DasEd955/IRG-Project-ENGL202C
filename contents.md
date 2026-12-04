---
title: "Table of Contents"
short_title: "Table of Contents"
permalink: /contents/
band_note: "Front matter"
description: "Every page in the guide, grouped by section."
prev_page:
  title: "Home"
  url: /
next_page:
  title: "About This Guide"
  url: /about/
---
<!-- DRAFT: EJ to reword -->

The guide has four parts: front matter that explains the guide, two sections of resources in roadmap order, and reference pages you can use at any time.

{% assign steps = site.resources | sort: "step" %}
<ol class="contents">
  <li>
    <a class="contents__group" href="{{ '/about/' | relative_url }}">About This Guide</a>
    <ol class="contents__sub">
      {%- for part in site.data.about %}
      <li><a href="{{ '/about/' | relative_url }}#{{ part.id }}">{{ part.title }}</a></li>
      {%- endfor %}
    </ol>
  </li>
  {%- for section in site.data.sections %}
  <li>
    <a class="contents__group" href="{{ section.url | relative_url }}">Section {{ section.number }}: {{ section.title }}</a>
    <ol class="contents__sub">
      {%- for r in steps %}{% if r.section == section.number %}
      <li><a href="{{ r.url | relative_url }}">Step {{ r.step }}: {{ r.title }}</a><span class="contents__note">{{ r.outcome }}. Cost: {{ r.cost_summary }}.</span></li>
      {%- endif %}{% endfor %}
    </ol>
  </li>
  {%- endfor %}
  <li>
    <span class="contents__group">Reference</span>
    <ol class="contents__sub">
      <li><a href="{{ '/turn-it-into-experience/' | relative_url }}">Turn It Into Experience</a><span class="contents__note">Your resume entry and interview answer.</span></li>
      <li><a href="{{ '/cost-at-a-glance/' | relative_url }}">Cost at a Glance</a><span class="contents__note">Every fee in one table.</span></li>
      <li><a href="{{ '/glossary/' | relative_url }}">Glossary</a><span class="contents__note">Business and legal terms in plain language.</span></li>
    </ol>
  </li>
</ol>
