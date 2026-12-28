{{- $me := hugo.Data.person -}}
{{- $about := .Params.about | default dict -}}
# {{ .Title }}

> {{ or $about.summary .Description }}

- Speaker: {{ $me.name }} ({{ $me.url }})
- Date: {{ .Date.Format "January 2006" }}
{{- with $about.event }}
- Event: {{ . }}
{{- end }}
{{- with $about.audience }}
- Audience: {{ . }}
{{- end }}
- Slides: {{ .Permalink }}
{{- if ne $about.speaker_page false }}
- About this talk: {{ $me.speaking }}#{{ path.Base .RelPermalink }}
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
{{ end }}
## More

- All talks: {{ site.Home.Permalink }}llms.txt
- About the speaker, in short: {{ $me.llms }}
- About the speaker, in full: {{ $me.llmsFull }}
- Invite {{ $me.name }} to speak: {{ $me.speaking }}
