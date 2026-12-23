<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/wordmark-dark.svg">
    <img src="assets/readme/wordmark.svg" alt="Cognitive Bridge" width="480">
  </picture>
</p>

# A project notebook that catches contradictions.

Claude writes down what it knows about your project. When a new claim clashes with an old one, you hear about it.

<br>

<a href="#01-install"><img src="assets/readme/install-it.svg" alt="Install Cognitive Bridge" height="64"></a>

<sub>v0.1.0 · Needs Python 3.11 or newer, and Claude Code or Claude Desktop.</sub>

<br>

| Go to | When you want to |
|:---|:---|
| **[01 Install](#01-install)** | Install it |
| **[02 Connect Claude](#02-connect-claude)** | Connect it to Claude |
| **[03 How it works](#03-how-it-works)** | Understand what it does |
| **[04 Troubleshooting](#04-troubleshooting)** | Fix a problem |
| **[05 Reference](#05-reference)** | Look up tools, design and the license |

<img src="assets/readme/section-1.svg" alt="Section 1 of 5" width="100%" height="80">

## 01 Install

```bash
git clone https://github.com/JosephOIbrahim/Cognitive-Bridge.git
cd Cognitive-Bridge
python3 -m venv .venv
```

On Windows, use `python` in place of `python3`.

<br>

**Turn on the environment.** Use the line for your system.

```bash
.venv\Scripts\activate       # Windows, PowerShell or Command Prompt
source .venv/Scripts/activate    # Windows, Git Bash
source .venv/bin/activate    # Mac and Linux
```

<br>

**Install and check**

```bash
pip install -e .
python -c "from cognitive_bridge.server import mcp; print('Ready.')"
```

You should see `Ready.`

<img src="assets/readme/section-2.svg" alt="Section 2 of 5" width="100%" height="80">

## 02 Connect Claude

Claude needs the full path to Python in the `.venv` folder. This prints it:

```bash
python -c "import sys; print(sys.executable)"
```

<br>

**Claude Code**

```bash
claude mcp add --scope user cognitive-bridge -- "FULL_PATH" -m cognitive_bridge.server
```

<br>

**Claude Desktop.** Open Settings, then Developer, then Edit Config. Add this, and restart Claude:

```json
{
  "mcpServers": {
    "cognitive-bridge": {
      "command": "FULL_PATH",
      "args": ["-m", "cognitive_bridge.server"]
    }
  }
}
```

On Windows, write each `\` in the path as `\\`.

<br>

**Try it.** Ask Claude: "What tools do you have from Cognitive Bridge?" You should see 8, all starting with `cb_`.

<img src="assets/readme/section-3.svg" alt="Section 3 of 5" width="100%" height="80">

## 03 How it works

```mermaid
flowchart TD
    accTitle: How a clash is caught
    accDescr: You tell Claude something. The bridge writes it down, compares it with what is already there, and flags a clash. You decide what stands.
    A["You tell<br/>Claude"] --> B["Written<br/>down"]
    B --> C["Compared<br/>with the rest"]
    C --> D["Clash<br/>flagged"]
    D --> E["You decide"]
    classDef default fill:#CFCFCF,stroke:#0A0A0A,stroke-width:1.5px,color:#0A0A0A
    classDef software fill:#FF7759,stroke:#0A0A0A,stroke-width:2.5px,color:#0A0A0A
    class B,C,D software
    linkStyle default stroke:#808080,stroke-width:2px
```

<sub>Orange is Cognitive Bridge. Gray is you.</sub>

<br>

**Four rules are built into the code,** so Claude can't skip them:

| Rule | What it means |
|:---|:---|
| **Strong claims need a test** | Say what would prove it wrong |
| **Understand first** | State the other side fairly before arguing |
| **Name the cost** | Every decision lists what was given up |
| **Not sure? Try it** | Suggest an experiment instead of arguing |

<br>

**Nothing is erased.** A withdrawn claim stays on record.

**The ranking comes from USD,** the layering format used in film. Each project is also saved as USD files, and a check confirms that both agree.

<img src="assets/readme/section-4.svg" alt="Section 4 of 5" width="100%" height="80">

## 04 Troubleshooting

| What you see | What to do |
|:---|:---|
| **An import error** | Turn on the environment, then run `pip install -e .` again |
| **No `cb_` tools in Claude** | Check the full path to Python, then restart Claude |
| **Your data in a folder named `~`** | An older guide set `CB_DB_DIR` to a path with `~`, which isn't understood. Back up that folder, then set `CB_DB_DIR` to its full path |
| **Similar claims aren't matched** | Run `pip install -e ".[semantic]"`. It adds a language model of about 90 MB. Restart Claude, then ask it to turn on `cross_path_detection` |

<br>

**[Report a problem](https://github.com/JosephOIbrahim/Cognitive-Bridge/issues)**

<img src="assets/readme/section-5.svg" alt="Section 5 of 5" width="100%" height="80">

## 05 Reference

Your data stays on your computer, in `~/.cognitive_bridge/projects/`.

| Page | What it holds |
|:---|:---|
| **[Full guide](docs/guide.md)** | Every tool, resource, profile and folder |
| **[Claude Desktop guide](docs/claude-desktop-guide.md)** | A slower walk through setup |
| **[Blueprint](docs/blueprint-v3.md)** | The full design |
| **[USD check](docs/patent_evidence/usda_composition_proof.md)** | How the ranking was compared with USD |
| **[Speed](https://josephoibrahim.github.io/Cognitive-Bridge/dev/bench/)** | Live benchmark charts |

<br>

<details>
<summary><strong>See it handle a real argument</strong></summary>

<br>

These scripts run without Claude:

```bash
python examples/basic_walkthrough.py
python examples/conflict_scenario.py
python examples/mongodb_scenario.py
```

</details>

<br>

### License

**MIT.** There is no license file in the repo yet.
