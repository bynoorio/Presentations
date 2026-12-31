{{- $me := hugo.Data.person -}}
{{- $about := .Params.about | default dict -}}
# {{ .Title }}

> {{ or $about.summary .Description }}

- Speaker: {{ $me.name }} ({{ $me.url }})
- Date: {{ .Date.Format "January 2006" }}
{{- with $about.event }}
- Event: {{ . }}
{{- end }}
{{- with $about.format }}
- Format: {{ . }}
{{- end }}
{{- with $about.audience }}
- Audience: {{ . }}
{{- end }}
- Slides: {{ .Permalink }}
{{- if ne $about.speaker_page false }}
- About this talk: {{ $me.speaking }}#{{ path.Base .RelPermalink }}
- In Arabic: {{ $me.speakingAr }}#{{ path.Base .RelPermalink }}
{{- end }}
- Languages available: Slides in English; delivered live in English or Arabic.
{{- with $about.superseded_by -}}
  {{- with site.GetPage . }}
- Newer version: [{{ .Title }}]({{ with .OutputFormats.Get "Talk" }}{{ .Permalink }}{{ else }}{{ .Permalink }}{{ end }}) (slides: {{ .Permalink }})
  {{- end -}}
{{- end }}
{{- with $about.guide }}
- Free guide: {{ . }}
{{- end }}
{{- with $about.covers }}

## What it covers

{{ range . -}}
- {{ . }}
{{ end -}}
{{- end }}
{{- with .Params.topics }}
Topics: {{ delimit . "; " }}
{{- end }}
{{ $slides := partial "talk-slides-md.html" . -}}
{{- if $slides }}

## Slides

{{ $slides }}
{{- end }}

## More

- All talks: {{ site.Home.Permalink }}llms.txt
- All talks with full slide text: {{ site.Home.Permalink }}llms-full.txt
- About the speaker, in short: {{ $me.llms }}
- About the speaker, in full: {{ $me.llmsFull }}
- Invite {{ $me.name }} to speak: {{ $me.speaking }}
