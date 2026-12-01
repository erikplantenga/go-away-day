# Samenwerken aan GoAwayDay

Erik en Benno werken vanuit eigen accounts in dezelfde repository. Start voor de reisinhoud bij [2027-overdracht](docs/2027-HANDOVER.md).

## Eenmalig: Erik
1. Open https://github.com/erikplantenga/go-away-day/settings/access.
2. Kies Add people en nodig Benno uit met zijn eigen GitHub-gebruikersnaam. Een collaborator op deze persoonlijke repository kan lezen, pushen en pull requests samenvoegen; Erik blijft eigenaar. Er is geen toegang tot andere privé-repositories of accountbeheer inbegrepen.
3. Deel het ChatGPT-project via Share → Only those invited → Benno → Edit. Edit laat hem ook bestanden/instructies aanpassen en mensen uitnodigen; spreek onderling af wie wordt uitgenodigd.
4. Plak [de projectinstructies](docs/CHATGPT-PROJECTINSTRUCTIES.txt) in de ChatGPT-projectinstellingen.
5. Controleer Vercel afzonderlijk met Benno's eerste wijziging. Uitnodigingen, GitHub-appselectie en Vercel-rechten zijn niet door deze bestanden ingesteld.

De ingestelde GitHub-app kan beperkter zijn dan de eigenaar van de repository. Deze voorbereiding heeft geen collaborators uitgenodigd, repository-beveiligingsregels ingesteld of Vercel-teamrechten gewijzigd.

## Eenmalig: Benno
1. Accepteer de GitHub-uitnodiging en de aparte ChatGPT-projectuitnodiging.
2. Koppel je eigen GitHub-account aan Codex of Cursor. Kies waar beschikbaar Only select repositories en selecteer alleen go-away-day; vraag Erik de GitHub-appselectie goed te keuren als dat nodig is.
3. Een gedeeld ChatGPT-project deelt geen accountkoppelingen of lokale werkbestanden. Gebruik een omgeving die code kan schrijven en pushen; alleen de GitHub-leesconnector is niet voldoende.
4. Open deze repository in je eigen werkomgeving. Voor lokaal gebruik:
   ```sh
   git clone https://github.com/erikplantenga/go-away-day.git
   cd go-away-day
   npm ci
   npm run dev
   ```
   De 2027-preview staat op /preview-2027. Voor gezamenlijke opgeslagen ideeën kunnen projectgebonden omgevingsvariabelen nodig zijn; beheer die via de bestaande deploymentinstellingen, niet via chat of git.

## Per wijziging
Begin met een schone werkboom; bewaar aanwezige wijzigingen eerst zonder ze te overschrijven.
```sh
git switch main
git pull --ff-only origin main
git switch -c benno/2027-korte-omschrijving
```
Gebruik voor Erik erik/2027-korte-omschrijving. Voeg je wijziging toe en controleer code:
```sh
npx next typegen
npx tsc --noEmit
```
Controleer zichtbare wijzigingen op mobiel en desktop. Commit alleen bedoelde bestanden, push je branch en open een pull request naar main. Schrijf erbij wat veranderde en wat je controleerde.

Beiden mogen een klaar voorstel samenvoegen, met geslaagde relevante controles. De check Samenwerken / TypeScript is een hulpmiddel; zonder branchbeveiliging blokkeert die een merge niet technisch. Er is geen verplichte goedkeuring door Erik ingesteld.

## Live publiceren
De app draait op https://go-away-day.vercel.app. Na samenvoegen naar main: controleer de Vercel-check en /preview-2027. De bestaande GitHub Pages-workflow maakt een afzonderlijke statische preview en heeft geen backend.

GitHub-schrijfrechten garanderen geen Vercel-deployrechten. Als Benno's commit wordt tegengehouden: controleer de commit-auteur, zijn eigen GitHub-koppeling in Vercel, het abonnement en project-/teamtoegang. Kies de passende toegangsoptie; deel geen persoonlijke Vercel-token en wijzig geen auteursnaam om een controle te omzeilen.

## Links en bronnen
- Repository: https://github.com/erikplantenga/go-away-day
- 2027: https://go-away-day.vercel.app/preview-2027
- Ideeën: https://go-away-day.vercel.app/ideeen-2027
- GitHub-rechten: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/permission-levels-for-a-personal-account-repository
- ChatGPT-projecten: https://help.openai.com/en/articles/10169521-projects-in-chatgpt
- GitHub koppelen: https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt
- Vercel-samenwerking: https://vercel.com/docs/deployments/troubleshoot-project-collaboration
