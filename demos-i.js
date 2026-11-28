/* Playgrounds for Three.js Harbor: first scene, controls & models, animating in 3D. Three.js loads through the page's import map. */
(function () {
  "use strict";
  const { h, slider, seg, reduce } = window.Q;
  const D = window.DEMOS;
  const code = (txt) => { const p = h("pre", { class: "codeout" }); p.textContent = txt; return p; };
  const chk = (label, on, checked) => { const id = "c" + Math.random().toString(36).slice(2, 8); const c = h("input", { type: "checkbox", id }); if (checked) c.checked = true; c.onchange = () => on(c.checked); return h("label", { for: id, style: "display:inline-flex;gap:6px;align-items:center;font-weight:700;font-size:.85rem;min-height:44px" }, c, label); };
  /* A tiny robot model (GLB, 13 KB) with named parts and a "Wave" clip, made for these lessons. */
  const ROBOT = "Z2xURgIAAADoMQAAUBoAAEpTT057ImFzc2V0Ijp7InZlcnNpb24iOiIyLjAiLCJnZW5lcmF0b3IiOiJDcmFmdHBpbG90IHJvYm90In0sInNjZW5lIjowLCJzY2VuZXMiOlt7Im5vZGVzIjpbOV19XSwibm9kZXMiOlt7Im5hbWUiOiJFeWUgTCIsIm1lc2giOjAsInRyYW5zbGF0aW9uIjpbLTAuMTgsMC4wNSwwLjMxXX0seyJuYW1lIjoiRXllIFIiLCJtZXNoIjoxLCJ0cmFuc2xhdGlvbiI6WzAuMTgsMC4wNSwwLjMxXX0seyJuYW1lIjoiQW50ZW5uYSIsIm1lc2giOjIsInRyYW5zbGF0aW9uIjpbMCwwLjUsMF19LHsibmFtZSI6IkhlYWQiLCJtZXNoIjozLCJ0cmFuc2xhdGlvbiI6WzAsMS44NSwwXSwiY2hpbGRyZW4iOlswLDEsMl19LHsibmFtZSI6IkJvZHkiLCJtZXNoIjo0LCJ0cmFuc2xhdGlvbiI6WzAsMC45NSwwXX0seyJuYW1lIjoiQXJtIEwiLCJtZXNoIjo1LCJ0cmFuc2xhdGlvbiI6Wy0wLjc1LDEuNDUsMF19LHsibmFtZSI6IkFybSBSIiwibWVzaCI6NiwidHJhbnNsYXRpb24iOlswLjc1LDEuNDUsMF19LHsibmFtZSI6IkZvb3QgTCIsIm1lc2giOjcsInRyYW5zbGF0aW9uIjpbLTAuMzUsMC4xNSwwLjA1XX0seyJuYW1lIjoiRm9vdCBSIiwibWVzaCI6OCwidHJhbnNsYXRpb24iOlswLjM1LDAuMTUsMC4wNV19LHsibmFtZSI6IlJvYm90IiwiY2hpbGRyZW4iOls0LDMsNSw2LDcsOF19XSwibWVzaGVzIjpbeyJuYW1lIjoiRXllIEwiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjowLCJOT1JNQUwiOjF9LCJpbmRpY2VzIjoyLCJtYXRlcmlhbCI6Mn1dfSx7Im5hbWUiOiJFeWUgUiIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjMsIk5PUk1BTCI6NH0sImluZGljZXMiOjUsIm1hdGVyaWFsIjoyfV19LHsibmFtZSI6IkFudGVubmEiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjo2LCJOT1JNQUwiOjd9LCJpbmRpY2VzIjo4LCJtYXRlcmlhbCI6M31dfSx7Im5hbWUiOiJIZWFkIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6OSwiTk9STUFMIjoxMH0sImluZGljZXMiOjExLCJtYXRlcmlhbCI6MX1dfSx7Im5hbWUiOiJCb2R5IiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MTIsIk5PUk1BTCI6MTN9LCJpbmRpY2VzIjoxNCwibWF0ZXJpYWwiOjB9XX0seyJuYW1lIjoiQXJtIEwiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjoxNSwiTk9STUFMIjoxNn0sImluZGljZXMiOjE3LCJtYXRlcmlhbCI6MH1dfSx7Im5hbWUiOiJBcm0gUiIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjE4LCJOT1JNQUwiOjE5fSwiaW5kaWNlcyI6MjAsIm1hdGVyaWFsIjowfV19LHsibmFtZSI6IkZvb3QgTCIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjIxLCJOT1JNQUwiOjIyfSwiaW5kaWNlcyI6MjMsIm1hdGVyaWFsIjoyfV19LHsibmFtZSI6IkZvb3QgUiIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjI0LCJOT1JNQUwiOjI1fSwiaW5kaWNlcyI6MjYsIm1hdGVyaWFsIjoyfV19XSwibWF0ZXJpYWxzIjpbeyJuYW1lIjoiVGVhbCIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuMTAyMjQxNzMzMDg4MTAxMzIsMC4zOTY3NTUyMzA3MjU2MjY4NSwwLjc5MTI5Nzk0MDMzMjYzMDIsMV0sIm1ldGFsbGljRmFjdG9yIjowLjMsInJvdWdobmVzc0ZhY3RvciI6MC40fX0seyJuYW1lIjoiQ29yYWwiLCJwYnJNZXRhbGxpY1JvdWdobmVzcyI6eyJiYXNlQ29sb3JGYWN0b3IiOlsxLjAsMC4xOTQ2MTc4MzA0NDE1NzU4LDAuMTA3MDIzMTAyOTc4MjY3NjEsMV0sIm1ldGFsbGljRmFjdG9yIjowLjEsInJvdWdobmVzc0ZhY3RvciI6MC41fX0seyJuYW1lIjoiSW5rIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC4wMjQxNTc2MzI0NDg1MDQ3NTYsMC4wNDIzMTE0MTA2MjA4MDk2NzUsMC4wOTA4NDE3MTExODM0MDc2OCwxXSwibWV0YWxsaWNGYWN0b3IiOjAuMSwicm91Z2huZXNzRmFjdG9yIjowLjV9fSx7Im5hbWUiOiJHb2xkIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMS4wLDAuNTg0MDc4NDE3ODkxMTY0MSwwLjA3NDIxMzU2ODM4MDE0OTYzLDFdLCJtZXRhbGxpY0ZhY3RvciI6MC41LCJyb3VnaG5lc3NGYWN0b3IiOjAuM319XSwiYWNjZXNzb3JzIjpbeyJidWZmZXJWaWV3IjowLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjQsInR5cGUiOiJWRUMzIiwibWluIjpbLTAuMDcsLTAuMDcsLTAuMDNdLCJtYXgiOlswLjA3LDAuMDcsMC4wM119LHsiYnVmZmVyVmlldyI6MSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI0LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3IjozLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjQsInR5cGUiOiJWRUMzIiwibWluIjpbLTAuMDcsLTAuMDcsLTAuMDNdLCJtYXgiOlswLjA3LDAuMDcsMC4wM119LHsiYnVmZmVyVmlldyI6NCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI0LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6NSwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3Ijo2LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjQsInR5cGUiOiJWRUMzIiwibWluIjpbLTAuMDQsLTAuMiwtMC4wNF0sIm1heCI6WzAuMDQsMC4yLDAuMDRdfSx7ImJ1ZmZlclZpZXciOjcsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyNCwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjgsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjozNiwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6OSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI0LCJ0eXBlIjoiVkVDMyIsIm1pbiI6Wy0wLjQsLTAuMywtMC4zXSwibWF4IjpbMC40LDAuMywwLjNdfSx7ImJ1ZmZlclZpZXciOjEwLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjQsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxMSwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3IjoxMiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI0LCJ0eXBlIjoiVkVDMyIsIm1pbiI6Wy0wLjYsLTAuNiwtMC40XSwibWF4IjpbMC42LDAuNiwwLjRdfSx7ImJ1ZmZlclZpZXciOjEzLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjQsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxNCwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3IjoxNSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI0LCJ0eXBlIjoiVkVDMyIsIm1pbiI6Wy0wLjEyNSwtMC45LC0wLjEyNV0sIm1heCI6WzAuMTI1LDAuMCwwLjEyNV19LHsiYnVmZmVyVmlldyI6MTYsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyNCwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjE3LCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MzYsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjE4LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjQsInR5cGUiOiJWRUMzIiwibWluIjpbLTAuMTI1LC0wLjksLTAuMTI1XSwibWF4IjpbMC4xMjUsMC4wLDAuMTI1XX0seyJidWZmZXJWaWV3IjoxOSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI0LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MjAsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjozNiwidHlwZSI6IlNDQUxBUiJ9LHsiYnVmZmVyVmlldyI6MjEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyNCwidHlwZSI6IlZFQzMiLCJtaW4iOlstMC4yLC0wLjE1LC0wLjNdLCJtYXgiOlswLjIsMC4xNSwwLjNdfSx7ImJ1ZmZlclZpZXciOjIyLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjQsInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoyMywiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2LCJ0eXBlIjoiU0NBTEFSIn0seyJidWZmZXJWaWV3IjoyNCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI0LCJ0eXBlIjoiVkVDMyIsIm1pbiI6Wy0wLjIsLTAuMTUsLTAuM10sIm1heCI6WzAuMiwwLjE1LDAuM119LHsiYnVmZmVyVmlldyI6MjUsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyNCwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjI2LCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MzYsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjI3LCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NSwidHlwZSI6IlNDQUxBUiIsIm1pbiI6WzBdLCJtYXgiOlsyXX0seyJidWZmZXJWaWV3IjoyOCwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUsInR5cGUiOiJWRUM0In0seyJidWZmZXJWaWV3IjoyOSwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjUsInR5cGUiOiJWRUM0In1dLCJidWZmZXJWaWV3cyI6W3siYnVmZmVyIjowLCJieXRlT2Zmc2V0IjowLCJieXRlTGVuZ3RoIjoyODgsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0IjoyODgsImJ5dGVMZW5ndGgiOjI4OCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjU3NiwiYnl0ZUxlbmd0aCI6NzIsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo2NDgsImJ5dGVMZW5ndGgiOjI4OCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjkzNiwiYnl0ZUxlbmd0aCI6Mjg4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6MTIyNCwiYnl0ZUxlbmd0aCI6NzIsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0IjoxMjk2LCJieXRlTGVuZ3RoIjoyODgsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0IjoxNTg0LCJieXRlTGVuZ3RoIjoyODgsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0IjoxODcyLCJieXRlTGVuZ3RoIjo3MiwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjE5NDQsImJ5dGVMZW5ndGgiOjI4OCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjIyMzIsImJ5dGVMZW5ndGgiOjI4OCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjI1MjAsImJ5dGVMZW5ndGgiOjcyLCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6MjU5MiwiYnl0ZUxlbmd0aCI6Mjg4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6Mjg4MCwiYnl0ZUxlbmd0aCI6Mjg4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6MzE2OCwiYnl0ZUxlbmd0aCI6NzIsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0IjozMjQwLCJieXRlTGVuZ3RoIjoyODgsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0IjozNTI4LCJieXRlTGVuZ3RoIjoyODgsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0IjozODE2LCJieXRlTGVuZ3RoIjo3MiwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjM4ODgsImJ5dGVMZW5ndGgiOjI4OCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjQxNzYsImJ5dGVMZW5ndGgiOjI4OCwidGFyZ2V0IjozNDk2Mn0seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjQ0NjQsImJ5dGVMZW5ndGgiOjcyLCJ0YXJnZXQiOjM0OTYzfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6NDUzNiwiYnl0ZUxlbmd0aCI6Mjg4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6NDgyNCwiYnl0ZUxlbmd0aCI6Mjg4LCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6NTExMiwiYnl0ZUxlbmd0aCI6NzIsInRhcmdldCI6MzQ5NjN9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo1MTg0LCJieXRlTGVuZ3RoIjoyODgsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo1NDcyLCJieXRlTGVuZ3RoIjoyODgsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo1NzYwLCJieXRlTGVuZ3RoIjo3MiwidGFyZ2V0IjozNDk2M30seyJidWZmZXIiOjAsImJ5dGVPZmZzZXQiOjU4MzIsImJ5dGVMZW5ndGgiOjIwfSx7ImJ1ZmZlciI6MCwiYnl0ZU9mZnNldCI6NTg1MiwiYnl0ZUxlbmd0aCI6ODB9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0Ijo1OTMyLCJieXRlTGVuZ3RoIjo4MH1dLCJidWZmZXJzIjpbeyJieXRlTGVuZ3RoIjo2MDEyfV0sImFuaW1hdGlvbnMiOlt7Im5hbWUiOiJXYXZlIiwic2FtcGxlcnMiOlt7ImlucHV0IjoyNywib3V0cHV0IjoyOCwiaW50ZXJwb2xhdGlvbiI6IkxJTkVBUiJ9LHsiaW5wdXQiOjI3LCJvdXRwdXQiOjI5LCJpbnRlcnBvbGF0aW9uIjoiTElORUFSIn1dLCJjaGFubmVscyI6W3sic2FtcGxlciI6MCwidGFyZ2V0Ijp7Im5vZGUiOjYsInBhdGgiOiJyb3RhdGlvbiJ9fSx7InNhbXBsZXIiOjEsInRhcmdldCI6eyJub2RlIjozLCJwYXRoIjoicm90YXRpb24ifX1dfV19ICAgfBcAAEJJTgApXI89KVyPvY/C9bwpXI89KVyPPY/C9bwpXI89KVyPPY/C9TwpXI89KVyPvY/C9TwpXI+9KVyPvY/C9TwpXI+9KVyPPY/C9TwpXI+9KVyPPY/C9bwpXI+9KVyPvY/C9bwpXI+9KVyPPY/C9bwpXI+9KVyPPY/C9TwpXI89KVyPPY/C9TwpXI89KVyPPY/C9bwpXI+9KVyPvY/C9TwpXI+9KVyPvY/C9bwpXI89KVyPvY/C9bwpXI89KVyPvY/C9TwpXI+9KVyPvY/C9TwpXI89KVyPvY/C9TwpXI89KVyPPY/C9TwpXI+9KVyPPY/C9TwpXI89KVyPvY/C9bwpXI+9KVyPvY/C9bwpXI+9KVyPPY/C9bwpXI89KVyPPY/C9bwAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwApXI89KVyPvY/C9bwpXI89KVyPPY/C9bwpXI89KVyPPY/C9TwpXI89KVyPvY/C9TwpXI+9KVyPvY/C9TwpXI+9KVyPPY/C9TwpXI+9KVyPPY/C9bwpXI+9KVyPvY/C9bwpXI+9KVyPPY/C9bwpXI+9KVyPPY/C9TwpXI89KVyPPY/C9TwpXI89KVyPPY/C9bwpXI+9KVyPvY/C9TwpXI+9KVyPvY/C9bwpXI89KVyPvY/C9bwpXI89KVyPvY/C9TwpXI+9KVyPvY/C9TwpXI89KVyPvY/C9TwpXI89KVyPPY/C9TwpXI+9KVyPPY/C9TwpXI89KVyPvY/C9bwpXI+9KVyPvY/C9bwpXI+9KVyPPY/C9bwpXI89KVyPPY/C9bwAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwAK1yM9zcxMvgrXI70K1yM9zcxMPgrXI70K1yM9zcxMPgrXIz0K1yM9zcxMvgrXIz0K1yO9zcxMvgrXIz0K1yO9zcxMPgrXIz0K1yO9zcxMPgrXI70K1yO9zcxMvgrXI70K1yO9zcxMPgrXI70K1yO9zcxMPgrXIz0K1yM9zcxMPgrXIz0K1yM9zcxMPgrXI70K1yO9zcxMvgrXIz0K1yO9zcxMvgrXI70K1yM9zcxMvgrXI70K1yM9zcxMvgrXIz0K1yO9zcxMvgrXIz0K1yM9zcxMvgrXIz0K1yM9zcxMPgrXIz0K1yO9zcxMPgrXIz0K1yM9zcxMvgrXI70K1yO9zcxMvgrXI70K1yO9zcxMPgrXI70K1yM9zcxMPgrXI70AAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwDNzMw+mpmZvpqZmb7NzMw+mpmZPpqZmb7NzMw+mpmZPpqZmT7NzMw+mpmZvpqZmT7NzMy+mpmZvpqZmT7NzMy+mpmZPpqZmT7NzMy+mpmZPpqZmb7NzMy+mpmZvpqZmb7NzMy+mpmZPpqZmb7NzMy+mpmZPpqZmT7NzMw+mpmZPpqZmT7NzMw+mpmZPpqZmb7NzMy+mpmZvpqZmT7NzMy+mpmZvpqZmb7NzMw+mpmZvpqZmb7NzMw+mpmZvpqZmT7NzMy+mpmZvpqZmT7NzMw+mpmZvpqZmT7NzMw+mpmZPpqZmT7NzMy+mpmZPpqZmT7NzMw+mpmZvpqZmb7NzMy+mpmZvpqZmb7NzMy+mpmZPpqZmb7NzMw+mpmZPpqZmb4AAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwCamRk/mpkZv83MzL6amRk/mpkZP83MzL6amRk/mpkZP83MzD6amRk/mpkZv83MzD6amRm/mpkZv83MzD6amRm/mpkZP83MzD6amRm/mpkZP83MzL6amRm/mpkZv83MzL6amRm/mpkZP83MzL6amRm/mpkZP83MzD6amRk/mpkZP83MzD6amRk/mpkZP83MzL6amRm/mpkZv83MzD6amRm/mpkZv83MzL6amRk/mpkZv83MzL6amRk/mpkZv83MzD6amRm/mpkZv83MzD6amRk/mpkZv83MzD6amRk/mpkZP83MzD6amRm/mpkZP83MzD6amRk/mpkZv83MzL6amRm/mpkZv83MzL6amRm/mpkZP83MzL6amRk/mpkZP83MzL4AAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwAAAAA+ZmZmvwAAAL4AAAA+AAAAAAAAAL4AAAA+AAAAAAAAAD4AAAA+ZmZmvwAAAD4AAAC+ZmZmvwAAAD4AAAC+AAAAAAAAAD4AAAC+AAAAAAAAAL4AAAC+ZmZmvwAAAL4AAAC+AAAAAAAAAL4AAAC+AAAAAAAAAD4AAAA+AAAAAAAAAD4AAAA+AAAAAAAAAL4AAAC+ZmZmvwAAAD4AAAC+ZmZmvwAAAL4AAAA+ZmZmvwAAAL4AAAA+ZmZmvwAAAD4AAAC+ZmZmvwAAAD4AAAA+ZmZmvwAAAD4AAAA+AAAAAAAAAD4AAAC+AAAAAAAAAD4AAAA+ZmZmvwAAAL4AAAC+ZmZmvwAAAL4AAAC+AAAAAAAAAL4AAAA+AAAAAAAAAL4AAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwAAAAA+ZmZmvwAAAL4AAAA+AAAAAAAAAL4AAAA+AAAAAAAAAD4AAAA+ZmZmvwAAAD4AAAC+ZmZmvwAAAD4AAAC+AAAAAAAAAD4AAAC+AAAAAAAAAL4AAAC+ZmZmvwAAAL4AAAC+AAAAAAAAAL4AAAC+AAAAAAAAAD4AAAA+AAAAAAAAAD4AAAA+AAAAAAAAAL4AAAC+ZmZmvwAAAD4AAAC+ZmZmvwAAAL4AAAA+ZmZmvwAAAL4AAAA+ZmZmvwAAAD4AAAC+ZmZmvwAAAD4AAAA+ZmZmvwAAAD4AAAA+AAAAAAAAAD4AAAC+AAAAAAAAAD4AAAA+ZmZmvwAAAL4AAAC+ZmZmvwAAAL4AAAC+AAAAAAAAAL4AAAA+AAAAAAAAAL4AAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwDNzEw+mpkZvpqZmb7NzEw+mpkZPpqZmb7NzEw+mpkZPpqZmT7NzEw+mpkZvpqZmT7NzEy+mpkZvpqZmT7NzEy+mpkZPpqZmT7NzEy+mpkZPpqZmb7NzEy+mpkZvpqZmb7NzEy+mpkZPpqZmb7NzEy+mpkZPpqZmT7NzEw+mpkZPpqZmT7NzEw+mpkZPpqZmb7NzEy+mpkZvpqZmT7NzEy+mpkZvpqZmb7NzEw+mpkZvpqZmb7NzEw+mpkZvpqZmT7NzEy+mpkZvpqZmT7NzEw+mpkZvpqZmT7NzEw+mpkZPpqZmT7NzEy+mpkZPpqZmT7NzEw+mpkZvpqZmb7NzEy+mpkZvpqZmb7NzEy+mpkZPpqZmb7NzEw+mpkZPpqZmb4AAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwDNzEw+mpkZvpqZmb7NzEw+mpkZPpqZmb7NzEw+mpkZPpqZmT7NzEw+mpkZvpqZmT7NzEy+mpkZvpqZmT7NzEy+mpkZPpqZmT7NzEy+mpkZPpqZmb7NzEy+mpkZvpqZmb7NzEy+mpkZPpqZmb7NzEy+mpkZPpqZmT7NzEw+mpkZPpqZmT7NzEw+mpkZPpqZmb7NzEy+mpkZvpqZmT7NzEy+mpkZvpqZmb7NzEw+mpkZvpqZmb7NzEw+mpkZvpqZmT7NzEy+mpkZvpqZmT7NzEw+mpkZvpqZmT7NzEw+mpkZPpqZmT7NzEy+mpkZPpqZmT7NzEw+mpkZvpqZmb7NzEy+mpkZvpqZmb7NzEy+mpkZPpqZmb7NzEw+mpkZPpqZmb4AAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIA/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAIC/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAPwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAACAvwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgD8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAAAAAAAAAAAgL8AAAEAAgAAAAIAAwAEAAUABgAEAAYABwAIAAkACgAIAAoACwAMAA0ADgAMAA4ADwAQABEAEgAQABIAEwAUABUAFgAUABYAFwAAAAAAAAAAPwAAgD8AAMA/AAAAQAAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAMCrdj+b9Yg+AAAAAAAAAABzD14/osH+PgAAAAAAAAAAwKt2P5v1iD4AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAD5b0s+AAAAAKXlej8AAAAA+W9LvgAAAACl5Xo/AAAAAPlvSz4AAAAApeV6PwAAAAAAAAAAAAAAAAAAgD8=";
  const robotBuffer = () => { const s = atob(ROBOT), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; };
  let libs = null;
  const loadThree = () => (libs = libs || Promise.all([import("three"), import("three/addons/controls/OrbitControls.js"), import("three/addons/loaders/GLTFLoader.js")]).then(([T, O, G]) => ({ THREE: T, OrbitControls: O.OrbitControls, GLTFLoader: G.GLTFLoader })));

  /* Shared: a stage that boots a renderer once Three.js has loaded. */
  function stage(el, hpx) {
    const box = h("div", { style: `position:relative;height:${hpx}px;border-radius:16px;overflow:hidden;background:#0f1724;margin-top:12px;border:2px solid var(--border);touch-action:none` });
    const msg = h("div", { style: "position:absolute;inset:0;display:grid;place-items:center;color:#cbd5e1;font-weight:700;text-align:center;padding:16px" }, "Loading Three.js…");
    box.append(msg);
    return { box, msg };
  }
  function boot(THREE, box, msg) {
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.domElement.style.display = "block";
    box.append(renderer.domElement); msg.remove();
    const scene = new THREE.Scene(); scene.background = new THREE.Color("#0f1724");
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    const fit = () => { const w = box.clientWidth || 300, hh = box.clientHeight || 300; renderer.setSize(w, hh); camera.aspect = w / hh; camera.updateProjectionMatrix(); };
    const ro = new ResizeObserver(fit); ro.observe(box); fit();
    return { renderer, scene, camera, dispose: () => { ro.disconnect(); renderer.setAnimationLoop(null); renderer.dispose(); } };
  }
  function run(el, hpx, setup) {
    const { box, msg } = stage(el, hpx);
    let stop = null, dead = false;
    loadThree().then((L) => { if (dead) return; const base = boot(L.THREE, box, msg); const extra = setup(L, base); stop = () => { if (extra) extra(); base.dispose(); }; })
      .catch((e) => { msg.textContent = "Three.js couldn't load. Check your internet connection, then reopen this lesson."; console.warn(e); });
    return { box, cleanup: () => { dead = true; if (stop) stop(); } };
  }
  const label = (box) => { const t = h("div", { style: "position:absolute;left:10px;top:10px;padding:5px 10px;border-radius:999px;background:#fffd;color:#1e293b;font:700 .8rem var(--f-body);pointer-events:none" }); box.append(t); return t; };

  /* ---------- Your First Scene ---------- */
  D.threescene = (el) => {
    const s = { geo: "knot", mat: "standard", light: true, fov: 45, dist: 5, wire: false };
    const css = code("");
    const GEO = { box: "BoxGeometry(1.4, 1.4, 1.4)", sphere: "SphereGeometry(1, 32, 16)", knot: "TorusKnotGeometry(0.8, 0.28, 128, 16)", ico: "IcosahedronGeometry(1.1, 0)" };
    const MAT = { basic: "MeshBasicMaterial", standard: "MeshStandardMaterial", normal: "MeshNormalMaterial" };
    let apply = () => {};
    const write = () => { css.textContent = `const camera = new THREE.PerspectiveCamera(${s.fov}, w / h, 0.1, 100);\ncamera.position.z = ${s.dist};\n\nconst mesh = new THREE.Mesh(\n  new THREE.${GEO[s.geo]},\n  new THREE.${MAT[s.mat]}(${s.mat === "normal" ? "" : '{ color: "#ff7a5c"'}${s.wire ? (s.mat === "normal" ? "{ wireframe: true }" : ", wireframe: true }") : s.mat === "normal" ? "" : " }"})\n);\nscene.add(mesh);\n${s.light ? 'scene.add(new THREE.AmbientLight("#ffffff", 0.3));\nconst sun = new THREE.DirectionalLight("#ffffff", 2.5);\nsun.position.set(3, 4, 5);\nscene.add(sun);' : "// no lights: Standard goes black, Basic and Normal don't care"}`; };
    const upd = () => { write(); apply(); };
    el.append(h("div", { class: "controls" }, h("span", { class: "eyebrow" }, "shape"), seg([["box", "box"], ["sphere", "sphere"], ["knot", "torus knot"], ["ico", "icosahedron"]], s.geo, (v) => { s.geo = v; upd(); })),
      h("div", { class: "controls" }, h("span", { class: "eyebrow" }, "material"), seg([["basic", "Basic"], ["standard", "Standard"], ["normal", "Normal"]], s.mat, (v) => { s.mat = v; upd(); }),
        chk("lights", (v) => { s.light = v; upd(); }, true), chk("wireframe", (v) => { s.wire = v; upd(); }, false)),
      h("div", { class: "controls" }, slider("field of view", 20, 100, s.fov, 1, (v) => { s.fov = v; upd(); }), slider("camera distance", 2, 10, s.dist, 0.5, (v) => { s.dist = v; upd(); })));
    const r = run(el, 300, ({ THREE }, { renderer, scene, camera }) => {
      const mesh = new THREE.Mesh(); scene.add(mesh);
      const amb = new THREE.AmbientLight("#ffffff", 0.3), sun = new THREE.DirectionalLight("#ffffff", 2.5); sun.position.set(3, 4, 5);
      const geos = {}, mats = {};
      const mk = { box: () => new THREE.BoxGeometry(1.4, 1.4, 1.4), sphere: () => new THREE.SphereGeometry(1, 32, 16), knot: () => new THREE.TorusKnotGeometry(0.8, 0.28, 128, 16), ico: () => new THREE.IcosahedronGeometry(1.1, 0) };
      apply = () => {
        mesh.geometry = geos[s.geo] = geos[s.geo] || mk[s.geo]();
        const key = s.mat + (s.wire ? "w" : "");
        mesh.material = mats[key] = mats[key] || (s.mat === "normal" ? new THREE.MeshNormalMaterial({ wireframe: s.wire }) : new THREE[MAT[s.mat]]({ color: "#ff7a5c", wireframe: s.wire }));
        if (s.light) scene.add(amb, sun); else scene.remove(amb, sun);
        camera.fov = s.fov; camera.position.set(0, 0, s.dist); camera.updateProjectionMatrix();
      };
      apply();
      let drag = null;
      const cv = renderer.domElement;
      cv.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
      cv.addEventListener("pointermove", (e) => { if (!drag) return; mesh.rotation.y += (e.clientX - drag[0]) * 0.01; mesh.rotation.x += (e.clientY - drag[1]) * 0.01; drag = [e.clientX, e.clientY]; });
      cv.addEventListener("pointerup", () => (drag = null));
      const clock = new THREE.Clock(), still = reduce();
      renderer.setAnimationLoop(() => { const dt = clock.getDelta(); if (!drag && !still) mesh.rotation.y += 0.6 * dt; renderer.render(scene, camera); });
      return () => { Object.values(geos).forEach((g) => g.dispose()); Object.values(mats).forEach((m) => m.dispose()); };
    });
    el.append(r.box, h("p", { class: "caption" }, "Drag the scene to turn the object. Try Standard with the lights off."), css);
    write();
    return r.cleanup;
  };

  /* ---------- Controls & Models ---------- */
  D.threemodels = (el) => {
    const css = code("");
    const write = (name) => { css.textContent = `const gltf = await new GLTFLoader().loadAsync("robot.glb");\nscene.add(gltf.scene);\n\nconst controls = new OrbitControls(camera, renderer.domElement);\ncontrols.enableDamping = true;\ncontrols.target.set(0, 1.1, 0);\ncontrols.maxPolarAngle = Math.PI / 2;\n\n// on click: raycaster.setFromCamera(pointer, camera)\nconst hit = raycaster.intersectObjects(scene.children, true)[0];\nhit.object.name; // "${name || "…"}"`; };
    let setAuto = () => {};
    el.append(h("div", { class: "controls" }, chk("autoRotate", (v) => setAuto(v), !reduce())));
    const r = run(el, 320, ({ THREE, OrbitControls, GLTFLoader }, { renderer, scene, camera }) => {
      camera.position.set(3.2, 2.4, 4.2);
      scene.add(new THREE.HemisphereLight("#ffffff", "#334155", 1.6));
      const sun = new THREE.DirectionalLight("#ffffff", 2); sun.position.set(3, 5, 4); scene.add(sun);
      const floor = new THREE.Mesh(new THREE.CircleGeometry(2.4, 48), new THREE.MeshStandardMaterial({ color: "#1e293b" })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true; controls.target.set(0, 1.1, 0); controls.maxPolarAngle = Math.PI / 2; controls.minDistance = 2.5; controls.maxDistance = 10;
      controls.autoRotate = !reduce(); controls.autoRotateSpeed = 1.5;
      setAuto = (v) => (controls.autoRotate = v);
      const tag = label(r.box); tag.textContent = "Tap a part of the robot";
      let robot = null, picked = null, saved = null;
      new GLTFLoader().parse(robotBuffer(), "", (gltf) => { robot = gltf.scene; scene.add(robot); }, (e) => { tag.textContent = "The model couldn't load."; console.warn(e); });
      const ray = new THREE.Raycaster(), pt = new THREE.Vector2(), cv = renderer.domElement;
      let down = null;
      cv.addEventListener("pointerdown", (e) => (down = [e.clientX, e.clientY]));
      cv.addEventListener("pointerup", (e) => {
        if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6 || !robot) return;
        const rc = cv.getBoundingClientRect();
        pt.set(((e.clientX - rc.left) / rc.width) * 2 - 1, -((e.clientY - rc.top) / rc.height) * 2 + 1);
        ray.setFromCamera(pt, camera);
        const hit = ray.intersectObjects(robot.children, true)[0];
        if (picked) { picked.material = saved; picked = null; }
        if (hit) { picked = hit.object; saved = picked.material; picked.material = saved.clone(); picked.material.emissive = new THREE.Color("#ffd23f"); picked.material.emissiveIntensity = 0.6; tag.textContent = "You picked: " + picked.name; write(picked.name); }
        else { tag.textContent = "Missed. Tap a part of the robot"; write(""); }
      });
      renderer.setAnimationLoop(() => { controls.update(); renderer.render(scene, camera); });
      return () => controls.dispose();
    });
    el.append(r.box, h("p", { class: "caption" }, "Drag to orbit, scroll or pinch to zoom, tap a part to pick it. The camera can't go below the floor."), css);
    write("");
    return r.cleanup;
  };

  /* ---------- Animating in 3D ---------- */
  D.threeanim = (el) => {
    const s = { slow: false, wave: !reduce() };
    const css = code("const clock = new THREE.Clock();\nconst mixer = new THREE.AnimationMixer(robot);\nmixer.clipAction(THREE.AnimationClip.findByName(gltf.animations, \"Wave\")).play();\n\nrenderer.setAnimationLoop(() => {\n  const dt = clock.getDelta();\n  leftGem.rotation.y  += 0.03;      // per frame: depends on the screen\n  rightGem.rotation.y += 1.8 * dt;  // per second: same everywhere\n  mixer.update(dt);\n  renderer.render(scene, camera);\n});");
    let setWave = () => {};
    el.append(h("div", { class: "controls" }, chk("slow device (15 fps)", (v) => (s.slow = v), false), chk("play the Wave clip", (v) => { s.wave = v; setWave(v); }, s.wave)));
    const r = run(el, 300, ({ THREE, GLTFLoader }, { renderer, scene, camera }) => {
      camera.position.set(0, 1.6, 7); camera.lookAt(0, 1.1, 0);
      scene.add(new THREE.HemisphereLight("#ffffff", "#334155", 1.6));
      const sun = new THREE.DirectionalLight("#ffffff", 2); sun.position.set(2, 5, 5); scene.add(sun);
      const gemGeo = new THREE.OctahedronGeometry(0.6);
      const gemA = new THREE.Mesh(gemGeo, new THREE.MeshStandardMaterial({ color: "#ff7a5c", flatShading: true }));
      const gemB = new THREE.Mesh(gemGeo, new THREE.MeshStandardMaterial({ color: "#5aa9e6", flatShading: true }));
      gemA.position.set(-2.6, 1.3, 0); gemB.position.set(2.6, 1.3, 0); scene.add(gemA, gemB);
      const tagA = label(r.box); tagA.textContent = "per frame";
      const tagB = label(r.box); tagB.style.left = "auto"; tagB.style.right = "10px"; tagB.textContent = "per second (dt)";
      const fps = label(r.box); fps.style.top = "auto"; fps.style.bottom = "10px";
      let mixer = null, action = null;
      new GLTFLoader().parse(robotBuffer(), "", (gltf) => {
        scene.add(gltf.scene); gltf.scene.scale.setScalar(0.9);
        mixer = new THREE.AnimationMixer(gltf.scene);
        action = mixer.clipAction(THREE.AnimationClip.findByName(gltf.animations, "Wave"));
        if (s.wave) action.play();
      }, (e) => console.warn(e));
      setWave = (v) => { if (!action) return; if (v) action.reset().play(); else action.stop(); };
      let last = performance.now(), frames = 0, acc = 0;
      renderer.setAnimationLoop((time) => {
        if (s.slow && time - last < 1000 / 15) return;
        const dt = Math.min(0.1, (time - last) / 1000); last = time;
        gemA.rotation.y += 0.03; gemB.rotation.y += 1.8 * dt;
        if (mixer) mixer.update(dt);
        frames++; acc += dt; if (acc > 0.5) { fps.textContent = Math.round(frames / acc) + " fps"; frames = 0; acc = 0; }
        renderer.render(scene, camera);
      });
      return () => gemGeo.dispose();
    });
    el.append(r.box, h("p", { class: "caption" }, "At 60 fps both gems turn at the same speed. Turn on the slow device: the per-frame gem slows down, the per-second gem doesn't, and the robot's clip stays on time."), css);
    return r.cleanup;
  };
})();
