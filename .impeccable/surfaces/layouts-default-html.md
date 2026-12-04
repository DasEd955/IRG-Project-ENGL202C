---
version: 1
slug: "layouts-default-html"
primary_target: "_layouts/default.html"
related_targets: ["_layouts/resource.html","index.md"]
---

# Surface brief: the guide site (all pages)

Scope: every page of the Jekyll site (landing, About front matter, two section intros, six resource pages, Turn It Into Experience, Glossary, Cost at a Glance). Visitor mode: Read.

Audience and job: Penn State CS, CE, and IST underclassmen who can build but have no internship; each visit answers "what is the next step, what does it cost, where do I do it?" Second reader: the ENGL 202C grader checking consistency, front matter, navigation, accessibility.

Constraints: verbatim abstracts; identical identifying block on six pages; no Penn State logos or official look; no em or en dashes in generated text; WCAG 2.1 AA; JS only for the mobile contents toggle.

Memorable moment: every resource opens like a part datasheet, so six pages read as one documented family.

## Direction contract

THESIS: Each resource is documented like an electronic component: a part style header, a Key Specifications table, then the description. Refuses the generic docs site of a white sidebar and blue links with metadata in a loose bullet list.

OWN-WORLD: White reading ground, near black ink, solder mask green (#0d5c3f) for header bands, section openers, and the active contents rail; silkscreen white labels on green; copper (#9a5a1c family) only for cost figures; ruled spec tables with hairline rows and small caps mono labels; a running head and a revision line ("Rev. Month Year") like a datasheet footer.

STORY: The reader sees where they stand in a six step sequence, reads cost and URL in one fixed spec block, reads the abstract, then follows Next step. They believe forming an LLC is cheap and doable, and they act on the first step.

FIRST VIEWPORT: Top running head with guide title and primary navigation; on resource pages a full width green band carrying the part ID (STEP 02 / PA-DOS) and section name; H1 below; Key Specifications table directly under the H1 (URL, Publisher, Cost, Last verified, always in this order); abstract begins in a 65 character column; contents sidebar on the left from 1024px, collapsible above content on phones. Landing: green band with title, value line, cost total figure, and the "Start the roadmap" action in the band.

FORM: Component Datasheet; position 3 on the ordered list; seed:9e93f3e5e5dab15c.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
