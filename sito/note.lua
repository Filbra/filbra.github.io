function Meta(m)
  m.slug = pandoc.MetaString("notes/" .. pandoc.path.filename(quarto.doc.input_file):gsub("%.qmd$", ".html"))
  m.isodate = pandoc.MetaString(pandoc.utils.normalize_date(pandoc.utils.stringify(m.date)) or "")
  return m
end
