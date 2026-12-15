# Capstone Project Antheia

Antheia explores how shoppers can choose clothing colors and combinations. The CLO1/CLO3 MVP is the offline Antheia prototype in `frontend/offline-mvp/dist`. It includes Style DNA, a sample Color & Style walkthrough, a rule-based AI Stylist chat and My Closet.

## Run the MVP

From the repository root, run `python3 -m http.server 8771 --bind 127.0.0.1 --directory frontend/offline-mvp/dist` and open `http://127.0.0.1:8771/`. The build serves all assets locally.

Favorites and manually named wardrobe items are saved in browser storage. Live AI, retailer feeds, accounts and photo-based styling are future product work. The guest budget prototype in PR #5 is a separate experiment.

## Evidence

- [Charter, MVP, prior work and ownership](docs/capstone/README.md)
- [Active backlog and traceability](docs/capstone/BOARD.md)
- [Original team repository](https://github.com/Ekosik7/Antheia) and [historical YouTrack](https://ekosik.youtrack.cloud/projects/ANT/issues)
- [Architecture](docs/architecture/overview.md), [diagrams](docs/diagrams/README.md), [risk register](docs/project-management/risks.md) and [UX reference](docs/ux/FIGMA-PROTOTYPE.md)
