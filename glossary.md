---
title: "Glossary"
short_title: "Glossary"
permalink: /glossary/
band_note: "Reference"
description: "Business and legal terms used in the guide, defined in plain language."
prev_page:
  title: "Cost at a Glance"
  url: /cost-at-a-glance/
---
<!-- DRAFT: EJ to reword. Definitions live in _data/glossary.yml. -->

This glossary defines the business and legal terms you will meet while forming your LLC. Terms are in alphabetical order, and most entries link to the step where the term matters most.

<dl class="glossary">
{%- for entry in site.data.glossary %}
  <div class="glossary__entry" id="{{ entry.id }}">
    <dt class="glossary__term">{{ entry.term }}{% if entry.expansion %} <span class="glossary__expansion">({{ entry.expansion }})</span>{% endif %}</dt>
    <dd class="glossary__def">
      <p>{{ entry.definition | smartify }}</p>
      {%- if entry.see %}
      {%- assign see_page = site.resources | where: "url", entry.see | first %}
      {%- if see_page %}
      <p class="glossary__see">Where it comes up: <a href="{{ see_page.url | relative_url }}">Step {{ see_page.step }}: {{ see_page.short_title }}</a></p>
      {%- endif %}
      {%- endif %}
    </dd>
  </div>
{%- endfor %}
</dl>
