# Home hero visual

The active building asset is `src/assets/home-office-cutout.png`, a photorealistic AI-generated transparent cutout made with the built-in imagegen tool. It is layered separately behind the existing people photo, rather than used as a full background.

Prompt: One coherent group of two modern office towers, taller rectangular tower on the right and lower tower extending left; crisp roof silhouettes, photographic facade detail, transparent background, no sky, ground, people, text or logos.

The earlier downloaded photo is retained but is no longer used: Patrick Tomasso / Unsplash, https://unsplash.com/photos/low-angle-photography-curtain-wall-buildings-gMes5dNykus

# Home sans-serif

Inter regular, medium and semibold, self-hosted from Google Fonts. Source: https://fonts.google.com/specimen/Inter. SIL Open Font License included in public/fonts/Inter-LICENSE.txt.

## Distinct left tower and grain update

- Left: src/assets/home-office-left-cutout.png, created using built-in imagegen; separate rounded-corner tower with horizontal facade bands and stepped podium to the right. Transparent background, grayscale architectural photography style; no sky, people, text or logos.
- Right: src/assets/home-office-cutout.png, original angular glass tower. No mirrored duplication.
- Grain: public/assets/home-noise.svg, SVG fractal noise at low opacity; two isolated decorative specks positioned separately.

## Upright left tower revision

Active left asset: src/assets/home-office-left-upright.png. Edited with built-in imagegen from the previous cutout: straighten perspective, near-horizontal floor bands and parallel vertical sides; preserve grayscale facade, podium and transparent background. The earlier assets remain available.

## Angular companion and Home closing sections

Active left asset: src/assets/home-office-left-angular.png. Created with built-in imagegen using the right tower as a reference. Prompt: distinct angular rectangular glass/concrete companion, broad left tower with stepped setbacks, vertical mullions and lower right podium, upright architectural photo, transparent background, no people/text/logos.

Home closing CTA and footer reuse src/assets/home-office-cutout.png with CSS grayscale and layered gradients. The top hero motif is public/assets/home-atmosphere.svg: sparse jittered circular dots fading downward. Brand and moving client names use bold Inter sans-serif.

## Connected closing image revision

Active closing image: src/assets/home-closing-building.png, generated with built-in imagegen. Prompt: one continuous connected contemporary office building, broad pale concrete grid with recessed square windows, tall right facade and lower left wing, black evening sky, realistic grayscale architectural photography; no collage, repeated towers, people, signs, text or logos. Used once by HomeClosing across the CTA and footer signature, with CSS dark gradients.

Home hero dot motif is blurred with CSS; two accent circles reduced to 2px and 1.5px. Home closing brand signature uses centered regular Georgia serif; header and strip remain bold Inter. WhatsApp buttons removed from Home, footer keeps a plain contact link.

## Glass tower closing refinement

Active shared CTA / Direct Contact / footer image: src/assets/home-closing-glass-building.png, made with built-in imagegen. Prompt: elegant glass office complex with slender silver vertical fins, chamfered corner and a connected low glass pavilion; tall tower on right third, dark negative space at left, monochrome architectural photography, no people/text/logos. Replaces the heavy square-window concrete facade while retaining one continuous scene.

## Low-rise closing building replacement
Asset: src/assets/home-closing-lowrise-building.png. Generated with built-in imagegen. Prompt: monochrome editorial photograph of one four-story horizontal limestone and glass office building, visible roofline, dark sky and left negative space, no towers or signage. Used for Home CTA, Direct Contact and continuous footer scene.


## Limestone architectural replacement
Asset: src/assets/home-closing-limestone-building.png. Generated using built-in imagegen. Prompt: realistic monochrome editorial architecture photograph of a contemporary twelve-storey limestone and recessed-glass office building, stepped rectangular volumes on the right, visible roofline, connected podium and dark left negative space; near-straight verticals; no people, cars, signs, logos or text. Used by shared Home CTA, Direct Contact and footer scene. Footer wordmark remains upright serif (font-style: normal).

## Modernist closing revision
Asset: src/assets/home-closing-modernist-building.png, generated with built-in imagegen. Prompt: monochrome architectural photograph of an eight-storey rectangular modernist concrete office building, deep narrow repeating windows, visible flat roof, two facades and connected lower left wing, dark left sky, upright verticals; no people, signs, logos or text. Returns to the original restrained grid architecture with a new image. Shared by Home CTA, Direct Contact and footer.

## Corporate office tower
Current asset: src/assets/home-closing-office-tower.png. Built-in imagegen prompt: photorealistic monochrome grade A downtown office tower with rectangular curtain-wall glass facades, fine mullions, subtle floor lines, visible roof and connected glass business podium; tower on right and dark left sky; no balconies, people, signs, cars, logos or text. Used in shared Home CTA, Direct Contact and footer.

## Separate Home and consultation scenes
Home: src/assets/home-closing-compact-limestone.png, edited with built-in imagegen using home-closing-limestone-building.png as reference. Prompt: preserve limestone frames, recessed glass, flat roof and monochrome realism of the right main building; remove all long left wings and podium; one compact upright building on right, dark left negative space. Direct Contact and its footer keep src/assets/home-closing-office-tower.png as explicitly requested. HomeClosing selects the asset using its consultation prop.

## L-shaped Home building
Home asset: src/assets/home-closing-l-shaped-office.png. Built-in imagegen edit of home-closing-compact-limestone.png. Prompt: preserve right limestone/glass office tower, add a connected lower left wing with one continuous level flat roof and matching recessed windows, forming an L silhouette; dark sky, monochrome realism, no cascading terraces, signs, people or logos. Consultation keeps home-closing-office-tower.png.
