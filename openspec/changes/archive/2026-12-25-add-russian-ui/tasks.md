## 1. Texts and language state

- [x] 1.1 Split `t` into `es` and `ru` dictionaries and pick the active one from `mm-restore-lang` or `navigator.language`; verify that both have the same keys and `node --check content.js` passes

## 2. Switch

- [x] 2.1 Add the `ES` / `RU` switch next to the title with an active state and save the choice; verify it survives a reload
- [x] 2.2 On switch, update the title, placeholder, button and `lang`, and re-render the shown card from the kept result; verify in the network panel that nothing is requested
- [x] 2.3 Adjust the history link label for Russian and verify it on a case with history

## 3. Documentation

- [x] 3.1 Add the stored language choice to `PRIVACY.md`; verify it names everything kept in `localStorage`
- [x] 3.2 Update the interface-language statement in the three READMEs and `CLAUDE.md`; verify no text still says the interface is Spanish only

## 4. Check on the live site

- [x] 4.1 Verify both languages at desktop and 600px widths: found case, error, switch during loading, suggestions and remove confirmation
