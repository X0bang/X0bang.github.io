One directory per project, named exactly as the page under content/projects/.
The same directory name is used in static/images/projects/, so a project's
stills and its animation sit under the same path in both roots.

  assets/  figures that go through Hugo's pipeline — resized, converted to
           WebP, fingerprinted. Anything not referenced by a template or a
           {{< figure >}} shortcode is never published.
  static/  served byte-for-byte. Animations live here because the pipeline
           would flatten them to one frame.

Front matter and shortcodes name a file the same way in both cases, without
the root: "images/projects/<project>/<file>". Hugo looks in assets/ first.

  poster.jpg          still behind an animated card thumbnail
  <name>-hero.<ext>   larger copy used at the top of the project page;
                      picked up automatically if it sits next to the thumb
  <name>-poster.<ext> still for that hero
