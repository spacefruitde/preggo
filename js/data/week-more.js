// Vertiefung der Wochenseiten. Index = vollendete SSW wie in weeks.js (12 = 12+0 bis 12+6).
// can: Was euer Baby jetzt kann · care: Vorsorge jetzt · ask: zwei Fragen für den Termin [Text, für wen]
// myth: passender Eintrag aus myths.js (genauer Wortlaut von q) · src: Quellen dieser Seite (Schlüssel aus WEEK_MORE_SOURCES)
// Jede Aussage in can und care, in weeks.js und im zugeordneten Mythos ist mit einer der Quellen in src belegt. Belegliste: project-files/wochenseiten/belege.md
// can stammt aus den Monatsseiten von familienplanung.de (BIÖG): Seite w entspricht der (w+1). SSW. In beiden Repos identisch halten.
export const WEEK_MORE_STAND = 'Dezember 2026';

export const WEEK_MORE_SOURCES = {
  fp1: ['familienplanung.de: 1. bis 4. SSW', 'https://www.familienplanung.de/schwangerschaft/schwangerschaftswochen/1-bis-4-schwangerschaftswoche/'],
  fp2: ['familienplanung.de: 5. bis 8. SSW', 'https://www.familienplanung.de/schwangerschaft/schwangerschaftswochen/5-bis-8-schwangerschaftswoche/'],
  fp3: ['familienplanung.de: 9. bis 12. SSW', 'https://www.familienplanung.de/schwangerschaft/schwangerschaftswochen/9-bis-12-schwangerschaftswoche/'],
  fp4: ['familienplanung.de: 13. bis 16. SSW', 'https://www.familienplanung.de/schwangerschaft/schwangerschaftswochen/13-bis-16-schwangerschaftswoche/'],
  fp5: ['familienplanung.de: 17. bis 20. SSW', 'https://www.familienplanung.de/schwangerschaft/schwangerschaftswochen/17-bis-20-schwangerschaftswoche/'],
  fp6: ['familienplanung.de: 21. bis 24. SSW', 'https://www.familienplanung.de/schwangerschaft/schwangerschaftswochen/21-bis-24-schwangerschaftswoche/'],
  fp7: ['familienplanung.de: 25. bis 28. SSW', 'https://www.familienplanung.de/schwangerschaft/schwangerschaftswochen/25-bis-28-schwangerschaftswoche/'],
  fp8: ['familienplanung.de: 29. bis 32. SSW', 'https://www.familienplanung.de/schwangerschaft/schwangerschaftswochen/29-bis-32-schwangerschaftswoche/'],
  fp9: ['familienplanung.de: 33. bis 36. SSW', 'https://www.familienplanung.de/schwangerschaft/schwangerschaftswochen/33-bis-36-schwangerschaftswoche/'],
  fp10: ['familienplanung.de: 37. bis 40. SSW', 'https://www.familienplanung.de/schwangerschaft/schwangerschaftswochen/37-bis-40-schwangerschaftswoche/'],
  gba: ['G-BA: Mutterschafts-Richtlinien (in Kraft seit 25.08.2026)', 'https://www.g-ba.de/richtlinien/19/'],
  gesund: ['gesund.bund.de: Schwangerschaftsvorsorge', 'https://gesund.bund.de/schwangerschaftsvorsorge'],
  bioeg: ['BIÖG: Broschüre Pränataldiagnostik (2025)', 'https://shop.bioeg.de/pdf/13625100.pdf'],
  rki: ['RKI: Schwangerschaft, Stillen und Impfungen', 'https://www.rki.de/DE/Themen/Infektionskrankheiten/Impfen/Impfthemen-A-Z/S/Schwangerschaft-Stillen.html'],
  rkip: ['RKI: Fragen und Antworten zur Keuchhusten-Impfung', 'https://www.rki.de/SharedDocs/FAQs/DE/Impfen/Pertussis/FAQ-Liste_Pertussis_Impfen.html'],
  sgb5: ['§ 24d SGB V: Ärztliche Betreuung und Hebammenhilfe', 'https://www.gesetze-im-internet.de/sgb_5/__24d.html'],
  muschg: ['§ 3 Mutterschutzgesetz: Schutzfristen', 'https://www.gesetze-im-internet.de/muschg_2018/__3.html'],
  famportal: ['Familienportal des Bundes: Mutterschaftsleistungen', 'https://www.familienportal.de/familienportal/familienleistungen/mutterschaftsleistungen'],
  dak: ['DAK: B-Streptokokken-Test', 'https://www.dak.de/dak/leistungen/schwangerschaft-und-geburt/schwangerschaftsuntersuchungen/b-streptokokken-test-so-schuetzen-sie-ihr-ungeborenes-kind_11414'],
  igel: ['IGeL-Monitor: Streptokokken-Test', 'https://igel-monitor.de/fileadmin/user_upload/Merkblatt_Streptokokken-Test.pdf'],
  awmf: ['AWMF-Leitlinie Geburtseinleitung (2021)', 'https://register.awmf.org/de/leitlinien/detail/015-088'],
  sport: ['familienplanung.de: Sport in der Schwangerschaft', 'https://www.familienplanung.de/schwangerschaft/gesundheit-und-ernaehrung/sport/'],
  oedeme: ['familienplanung.de: Ödeme', 'https://www.familienplanung.de/schwangerschaft/die-schwangerschaft/beschwerden-und-krankheiten/beschwerden/oedeme/'],
  embryotox: ['Embryotox (Charité)', 'https://www.embryotox.de/'],
  msdf: ['MSD Manual: Entwicklungsstadien des Fötus', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-frauen/normale-schwangerschaft/entwicklungsstadien-des-f%C3%B6tus'],
  msdw: ['MSD Manual: Schwangerschaft Woche für Woche', 'https://www.msdmanuals.com/de/heim/multimedia/table/schwangerschaft-woche-f%C3%BCr-woche'],
  msdk: ['MSD Manual: Körperliche Veränderungen während der Schwangerschaft', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-frauen/normale-schwangerschaft/k%C3%B6rperliche-ver%C3%A4nderungen-w%C3%A4hrend-der-schwangerschaft'],
  msdp: ['MSD Manual: Präeklampsie und Eklampsie', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-frauen/schwangerschaftskomplikationen/pr%C3%A4eklampsie-und-eklampsie'],
  unsw: ['UNSW Embryology: Fetal Development (Größen und Gewichte, Archivkopie, englisch)', 'https://web.archive.org/web/20261202160203/https://embryology.med.unsw.edu.au/embryology/index.php/Fetal_Development'],
  iqwig: ['gesundheitsinformation.de (IQWiG): Wenn die Geburt auf sich warten lässt', 'https://www.gesundheitsinformation.de/wenn-das-baby-auf-sich-warten-laesst-wann-die-geburt-einleiten.html'],
  iqwigks: ['gesundheitsinformation.de (IQWiG): Wann kommt ein Kaiserschnitt infrage?', 'https://www.gesundheitsinformation.de/wann-kommt-ein-kaiserschnitt-infrage.html'],
  iqwigein: ['IQWiG: Nicht-medikamentöse Verfahren zur Geburtseinleitung (2025)', 'https://www.iqwig.de/download/t23-01_nicht-medikamentoese-verfahren-zur-geburtseinleitung_themencheck-kompakt_v1-0.pdf'],
  aok: ['AOK: Geburtstermin überschritten', 'https://www.aok.de/pk/magazin/familie/geburt/geburtstermin-ueberschritten-was-nun-passiert/'],
  elternzeit: ['Familienportal des Bundes: Wann und wie muss ich Elternzeit beantragen?', 'https://familienportal.de/familienportal/familienleistungen/elternzeit/faq/wann-und-wie-muss-ich-elternzeit-beantragen--124810'],
  elterngeld: ['Familienportal des Bundes: Wie kann ich Elterngeld beantragen?', 'https://familienportal.de/familienportal/familienleistungen/elterngeld/faq/wie-kann-ich-elterngeld-beantragen--124762'],
  tommys: ['Tommy’s / NHS: Weniger Kindsbewegungen (deutsch, geprüft 01/2026)', 'https://www.walsallhealthcare.nhs.uk/wp-content/uploads/2026/07/Reduced-Fetal-Movement-German.pdf'],
  nhsschlaf: ['NHS: Müdigkeit und Schlafposition in der Schwangerschaft (englisch)', 'https://www.nhs.uk/pregnancy/common-symptoms/tiredness/'],
  aebschlaf: ['Ärzteblatt: Seitenlage im Schlaf', 'https://www.aerzteblatt.de/news/schwangerschaft-seitenlage-im-schlaf-entspannt-den-feten-1000cd71-34c9-499c-87fd-321048f2e023'],
  gesunderl: ['gesund.bund.de: Was ist in der Schwangerschaft erlaubt?', 'https://gesund.bund.de/schwangerschaft-erlaubt'],
  ble: ['Netzwerk Gesund ins Leben (BLE): Energiebedarf in der Schwangerschaft', 'https://www.gesund-ins-leben.de/fileadmin/resources/import/pdf/vortrag_he_schwangerschaft_2020_1_energie.pdf'],
  barmer: ['BARMER: Schwangerschaftsmythen', 'https://www.barmer.de/gesundheit-verstehen/familie/schwangerschaft/gesunde-schwangerschaft/schwangerschaftsmythen-1054064'],
  dakflug: ['DAK: Reisen in der Schwangerschaft', 'https://www.dak.de/dak/gesundheit/familie-leben/schwangerschaft/schwanger-fliegen_13646'],
  bfr: ['BfR: Verbrauchertipps zum Schutz vor Toxoplasmose', 'https://www.bfr.bund.de/cm/350/verbrauchertipps_schutz_vor_toxoplasmose.pdf'],
  vz: ['Verbraucherzentrale: Zahnvorsorge für Schwangere', 'https://www.verbraucherzentrale.de/wissen/gesundheit-pflege/aerztinnen-und-kliniken/zahnvorsorge-fuer-kinder-schwangere-und-pflegebeduerftige-12914'],
  emf: ['gesund.bund.de: Elektromagnetische Felder', 'https://gesund.bund.de/elektromagnetische-felder-emf'],
  ema: ['Ärzteblatt: EMA zu Paracetamol in der Schwangerschaft (2025)', 'https://www.aerzteblatt.de/news/paracetamol-bei-schwangeren-us-regierung-sieht-autismusrisiko-widerspruch-aus-europa-43944024-f5cd-49dc-92f9-bcecb978956a'],
  destatis: ['Destatis: Kaiserschnittrate 2024', 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/05/PD26_N028_23.html'],
  hd: ['Universitätsklinikum Heidelberg: Früher Schwangerschaftsverlust', 'https://klinikum.uni-heidelberg.de/fileadmin/frauenklinik/Sonstige_Dateien/frueher_Schwangerschaftsverlust.pdf'],
  gvat: ['gesundheit.gv.at: Verhütung nach der Geburt', 'https://www.gesundheit.gv.at/leben/eltern/nach-der-geburt/verhuetung-nach-geburt.html'],
  usbaby: ['Ärzteblatt: Ultraschall in der Schwangerschaft, was erlaubt ist', 'https://www.aerzteblatt.de/news/ultraschall-in-der-schwangerschaft-was-erlaubt-und-was-verboten-ist-f2fca01b-2201-4bd5-8f5d-4716bdb396ff'],
  mond: ['Londero u. a. 2024: Mond, Sonne und Geburtenrate (BMC, englisch)', 'https://link.springer.com/article/10.1186/s12884-024-06654-1'],
  haar: ['Costigan u. a. 2006: Sodbrennen und Haare (Birth, englisch)', 'https://pubmed.ncbi.nlm.nih.gov/17150070/'],
  utah: ['University of Utah Health: Sodbrennen und Babyhaare (englisch)', 'https://healthcare.utah.edu/healthfeed/2026/08/pregnancy-heartburn-why-it-happens-and-why-it-has-nothing-do-your-babys-hair'],
  pstg: ['§ 20 Personenstandsgesetz: Anzeige durch Einrichtungen', 'https://www.gesetze-im-internet.de/pstg/__20.html'],
  cleveland: ['Cleveland Clinic: Nabelschnur um den Hals (2025, englisch)', 'https://my.clevelandclinic.org/health/diseases/nuchal-cord'],
  gvnabel: ['gesundheit.gv.at: Geburtskomplikationen, Nabelschnur', 'https://www.gesundheit.gv.at/leben/eltern/geburt/geburtskomplikationen.html'],
  nhshaar: ['NHS: Haare färben in der Schwangerschaft (englisch)', 'https://www.nhs.uk/best-start-in-life/pregnancy/using-hair-dye-in-pregnancy-is-it-safe/'],
  auhaar: ['Apotheken Umschau: Kosmetik in der Schwangerschaft', 'https://www.apotheken-umschau.de/familie/schwangerschaft/gesunde-schwangerschaft/kosmetik-worauf-schwangere-achten-sollten-790295.html'],
  uktis: ['UKTIS/Bumps: Sauna und Whirlpool in der Schwangerschaft (2016, Archivkopie, englisch)', 'https://web.archive.org/web/20240915061436/https://www.medicinesinpregnancy.org/leaflets-a-z/saunashot-tubs/'],
  gilstill: ['Gesund ins Leben: Fragen und Mythen rund ums Stillen', 'https://www.gesund-ins-leben.de/fuer-familien/alles-fuer-die-stillzeit/fragen-und-mythen-rund-ums-stillen/'],
  stilllex: ['Still-Lexikon: Zu wenig Milch', 'https://www.still-lexikon.de/zu-wenig-milch/'],
  iqwigpda: ['gesundheitsinformation.de (IQWiG): PDA und andere Schmerzmittel bei der Geburt', 'https://www.gesundheitsinformation.de/periduralanaesthesie-pda-und-andere-medikamente-gegen-schmerzen-bei-der-geburt.html'],
  gbagdm: ['G-BA: Merkblatt Schwangerschaftsdiabetes (Stand 09/2023)', 'https://www.g-ba.de/downloads/17-98-3215/2023-09-21_G-BA-Versicherteninformation_Schwangerschaftsdiabetes_bf.pdf'],
  rkigdm: ['RKI: Gestationsdiabetes in Deutschland (Journal of Health Monitoring 2021)', 'https://edoc.rki.de/handle/176904/8385'],
  msdfg: ['MSD Manual: Fehlgeburt', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-frauen/erkrankungen-in-der-fr%C3%BChen-schwangerschaft/fehlgeburt'],
  msdbl: ['MSD Manual: Vaginale Blutungen in der Frühschwangerschaft', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-frauen/symptome-w%C3%A4hrend-der-schwangerschaft/vaginale-blutungen-in-der-fr%C3%BChschwangerschaft'],
  msdeu: ['MSD Manual: Ektope Schwangerschaft', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-frauen/erkrankungen-in-der-fr%C3%BChen-schwangerschaft/ektope-schwangerschaft'],
  msdpp: ['MSD Manual: Placenta praevia', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-frauen/schwangerschaftskomplikationen/placenta-praevia'],
  msdrh: ['MSD Manual: Hämolytische Krankheit beim Fötus und Neugeborenen (Rhesus)', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-frauen/schwangerschaftskomplikationen/h%C3%A4molytische-krankheit-beim-f%C3%B6tus-und-beim-neugeborenen'],
  blutspende: ['DRK-Blutspendedienst: Blutgruppen-Verteilung in Deutschland', 'https://www.blutspende.de/magazin/von-a-bis-0/blutgruppen-verteilung-in-der-bevoelkerung'],
  msdgelb: ['MSD Manual: Gelbsucht beim Neugeborenen', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-kindern/erkrankungen-der-verdauungsorgane-und-der-leber-bei-neugeborenen/gelbsucht-beim-neugeborenen'],
  msdan: ['MSD Manual: Anämien während einer Schwangerschaft', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-frauen/normale-schwangerschaft/an%C3%A4mien-w%C3%A4hrend-einer-schwangerschaft'],
  msdsd: ['MSD Manual: Schilddrüsenerkrankungen in der Schwangerschaft', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-frauen/durch-erkrankungen-erschwerte-schwangerschaften/schilddr%C3%BCsenerkrankungen-in-der-schwangerschaft'],
  msdadeno: ['MSD Manual: Adenomyose', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-frauen/verschiedenartige-gyn%C3%A4kologische-abnormit%C3%A4ten/adenomyosis-uteri'],
  dakendo: ['DAK: Endometriose, Kinderwunsch und Schwangerschaft', 'https://www.dak.de/dak/gesundheit/familie-leben/schwangerschaft/endometriose-schwangerschaft_85886'],
  tkfrueh: ['Ärzteblatt: Anteil der Frühchen geht weiter zurück (TK-Daten 2024)', 'https://www.aerzteblatt.de/news/anteil-der-fruhchen-geht-weiter-zuruck-1feb8b12-da3f-47a3-88ef-90135ee070cb'],
  gvfrueh: ['gesundheit.gv.at: Frühgeburt', 'https://www.gesundheit.gv.at/leben/eltern/geburt/fruehgeburt.html'],
  iqwigbel: ['gesundheitsinformation.de (IQWiG): Beckenendlage, äußere Wendung (Stand 07/2026)', 'https://www.gesundheitsinformation.de/pdf/geburt/eh_beckenendlage_aeussere-wendung.pdf'],
  gbanipt: ['G-BA: Versicherteninformation Bluttest auf Trisomien (08/2026)', 'https://www.g-ba.de/downloads/17-98-5156/2026-08-25_G-BA_Versicherteninformation_NIPT_bf.pdf'],
  gbwb: ['gesund.bund.de: Wochenbettdepression', 'https://gesund.bund.de/wochenbettdepression'],
  aafp: ['American Family Physician: Blutungen im ersten Drittel (2019, englisch)', 'https://www.aafp.org/pubs/afp/issues/2019/0201/p166.html'],
  nice: ['NICE-Leitlinie NG126: Diagnose in der Frühschwangerschaft (englisch)', 'https://www.nice.org.uk/guidance/NG126/chapter/diagnosis-of-viable-intrauterine-pregnancy-and-of-tubal-ectopic-pregnancy'],
  bmjfg: ['BMJ 2015: Studie zu sicheren Ultraschall-Kriterien (englisch)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4580727'],
  statwin: ['StatPearls: Anembryonic Pregnancy (englisch)', 'https://www.ncbi.nlm.nih.gov/books/NBK499938/'],
  misass: ['Miscarriage UK: Anembryonic pregnancy (englisch)', 'https://www.miscarriageuk.org/types-of-pregnancy-loss/anembryonic-pregnancy/'],
  glowm: ['GLOWM: Ultraschall im ersten Drittel (englisch)', 'https://www.glowm.com/section-view/heading/diagnostic-ultrasound-in-the-first-trimester-of-pregnancy/item/94'],
  uhb: ['University Hospitals Birmingham: Unklarer früher Ultraschall (englisch)', 'https://www.uhb.nhs.uk/media/gjxepulm/pi-epau-pregnancy-uncertain-viability.pdf'],
  onmwin: ['Onmeda: Windei und Eckenhocker', 'https://www.onmeda.de/gesundheit/schwangerschaft/windei-id202927/'],
  cchcg: ['Cleveland Clinic: hCG (englisch)', 'https://my.clevelandclinic.org/health/diagnostics/22489-human-chorionic-gonadotropin'],
  telefonseelsorge: ['TelefonSeelsorge Deutschland', 'https://www.telefonseelsorge.de/'],
  lgl: ['LGL Bayern: Sicherer und gesunder Babyschlaf', 'https://www.lgl.bayern.de/gesundheit/praevention/kindergesundheit/sicherer_babyschlaf/index.htm'],
  gbrr: ['gesund.bund.de: Ringelröteln', 'https://gesund.bund.de/ringelroeteln'],
  rkicmv: ['RKI-Ratgeber: Zytomegalievirus-Infektion', 'https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Ratgeber/Ratgeber_Zytomegalievirus.html'],
  rkitoxo: ['RKI-Ratgeber: Toxoplasmose', 'https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Ratgeber/Ratgeber_Toxoplasmose.html'],
  bfrlis: ['BfR: Schutz vor Lebensmittelinfektionen mit Listerien', 'https://www.bfr.bund.de/cm/350/verbrauchertipps-schutz-vor-lebensmittelinfektionen-mit-listerien.pdf'],
  nhsdamm: ['NHS: Dammschnitt und Dammriss (englisch)', 'https://www.nhs.uk/pregnancy/labour-and-birth/episiotomy-and-perineal-tears/'],
  fpdamm: ['familienplanung.de: Geburtsverletzungen', 'https://www.familienplanung.de/schwangerschaft/geburt/rund-um-die-geburt/verletzungen/'],
  nhsgrowth: ['West Hertfordshire NHS: Wachstum des Babys kontrollieren (englisch)', 'https://www.westhertshospitals.nhs.uk/maternity-microsite/your-pregnancy/monitoring-your-babys-growth'],
  msdsga: ['MSD Manual: Für das Schwangerschaftsalter zu kleine Neugeborene', 'https://www.msdmanuals.com/de/heim/gesundheitsprobleme-von-kindern/allgemeine-beschwerden-bei-neugeborenen/f%C3%BCr-das-schwangerschaftsalter-zu-kleine-small-for-gestational-age-sga-neugeborene'],
  cochrangst: ['Cochrane: Nicht-medikamentöse Hilfe bei Angst vor der Geburt', 'https://www.cochrane.org/de/evidence/CD013321_non-pharmacological-interventions-fear-childbirth-tocophobia-pregnancy'],
  awmfzw: ['AWMF-Leitlinie Zwillingsschwangerschaften (2020)', 'https://register.awmf.org/de/leitlinien/detail/015-087'],
};

export const WEEK_MORE = {
  4: {
    can: 'Sein Herz ist noch ein kleines Röhrchen, aber es fängt schon an zu schlagen.',
    care: ['Noch kein Termin nötig. Das erste Ultraschall-Screening ist ab 8+0 vorgesehen.'],
    ask: [['Welche Nahrungsergänzung brauche ich wirklich?', 'Praxis'], ['Ab wann sollen wir zum ersten Termin kommen?', 'Praxis']],
    myth: 'Stress der Mutter kann eine Fehlgeburt auslösen.',
    src: ['fp2', 'gba', 'fp1', 'msdw', 'hd']
  },
  5: {
    can: 'Das Neuralrohr entsteht. Daraus werden später Gehirn und Rückenmark.',
    care: ['Jetzt den ersten Termin ausmachen. Die Vorsorge können Frauenärztin oder Hebamme übernehmen, nur die Ultraschall-Screenings macht die Praxis.', 'Wird jetzt schon geschallt, sieht man oft nur die Fruchthöhle. Der Embryo zeigt sich meist erst um SSW 6, der Herzschlag kurz danach.'],
    ask: [['Nehme ich Medikamente, die ich jetzt umstellen sollte?', 'Praxis'], ['Ist bei mir etwas zu beachten, weil es meine erste Schwangerschaft ist?', 'Praxis']],
    myth: 'Kaffee ist komplett tabu.',
    src: ['fp2', 'gesund', 'embryotox', 'msdf', 'msdk', 'gesunderl', 'aafp']
  },
  6: {
    can: 'Erste Nervenzellen schicken schon Signale in den Körper und empfangen welche zurück.',
    care: ['Zur ersten Vorsorge gehören ein ausführliches Gespräch über Gesundheit, Vorerkrankungen und frühere Schwangerschaften und eine allgemeine und gynäkologische Untersuchung.'],
    ask: [['Wann ist der errechnete Termin, und wie sicher ist er?', 'Praxis'], ['Was hilft mir gegen die Übelkeit, und ab wann sollte ich mich melden?', 'Praxis']],
    myth: 'Schwangere müssen für zwei essen.',
    src: ['fp2', 'gba', 'msdw', 'sgb5', 'ble', 'barmer']
  },
  7: {
    can: 'Die meisten Organe sind angelegt, einige arbeiten schon. Die Hände sind dabei etwas weiter als die Füße.',
    care: ['Beim ersten Termin wird Blut abgenommen: Blutgruppe und Rhesusfaktor, Antikörpersuchtest, Syphilis, Hepatitis B (entfällt, wenn ihr nachweislich immun seid) und Röteln-Schutz, falls keine zwei Impfungen belegt sind. Ein HIV-Test wird allen empfohlen, er ist freiwillig.', 'Eine Urinprobe wird auf Chlamydien getestet.'],
    ask: [['Bin ich gegen Röteln und Windpocken geschützt?', 'Praxis'], ['Welche Ergebnisse stehen später im Mutterpass?', 'Praxis']],
    myth: 'Ein Glas Wein ab und zu schadet nicht.',
    src: ['fp2', 'gba', 'msdw', 'vz', 'gesunderl']
  },
  8: {
    can: 'Es kann Arme und Beine bewegen, auch wenn ihr davon noch lange nichts spürt.',
    care: ['Das erste Ultraschall-Screening liegt zwischen 8+0 und 11+6. Geschaut wird, ob die Schwangerschaft in der Gebärmutter sitzt, ob das Herz schlägt, wie viele Babys es sind und wie groß.', 'Den Mutterpass bekommt ihr, sobald die Schwangerschaft festgestellt ist.'],
    ask: [['Passt die Größe im Ultraschall zum errechneten Termin?', 'Praxis'], ['Können wir ein Ultraschallbild mitnehmen?', 'Praxis']],
    myth: 'Ultraschall schadet dem Baby.',
    src: ['fp3', 'gba', 'msdf', 'msdk', 'fp2', 'usbaby']
  },
  9: {
    can: 'Nerven und Muskeln arbeiten schon zusammen. Das ist die Grundlage für jede Bewegung.',
    care: ['Bei jedem Termin: Gewicht, Blutdruck und Urin auf Eiweiß und Zucker.', 'Wer möchte, informiert sich jetzt über Tests auf Trisomien. Alle sind freiwillig, und ihr habt auch ein Recht auf Nichtwissen.'],
    ask: [['Welche Tests auf Trisomien gibt es, und was sagen sie aus?', 'Praxis'], ['Welche Untersuchungen zahlen wir selbst, und welche brauchen wir wirklich?', 'Praxis']],
    myth: 'Die Katze muss weg.',
    src: ['fp3', 'gba', 'bioeg', 'sport', 'msdw', 'bfr']
  },
  10: {
    can: 'Um diese Zeit werden die Linien an Händen, Fingern und Füßen festgelegt, also auch die späteren Fingerabdrücke.',
    care: ['Der Bluttest auf Trisomie 13, 18 und 21 (NIPT) ist ab etwa jetzt möglich. Die Kasse zahlt ihn im Einzelfall, wenn ihr ihn nach ärztlicher Beratung gemeinsam für sinnvoll haltet.'],
    ask: [['Ist der Bluttest auf Trisomien für uns sinnvoll?', 'Praxis'], ['Was passiert, wenn ein Test auffällig ist?', 'Praxis']],
    myth: 'Die Übelkeit hört immer nach SSW 12 auf.',
    src: ['fp3', 'gba', 'bioeg', 'msdw', 'msdk', 'fp2']
  },
  11: {
    can: 'Seine Nieren arbeiten schon und scheiden Urin ins Fruchtwasser aus.',
    care: ['Das Ersttrimester-Screening (Nackenfalte plus Blutwerte) ist etwa bis 13+6 möglich. Es ist eine Selbstzahlerleistung, laut BIÖG etwa 150 bis 250 Euro.', 'Falls noch offen: Das erste Ultraschall-Screening ist bis 11+6 vorgesehen.'],
    ask: [['Brauchen wir das Ersttrimester-Screening, wenn wir schon andere Tests machen?', 'Praxis'], ['Wie oft sehen wir uns ab jetzt?', 'Praxis']],
    myth: 'Sex kann dem Baby schaden.',
    src: ['fp3', 'bioeg', 'gba', 'msdw', 'fp2', 'vz', 'gesunderl']
  },
  12: {
    can: 'Es dreht und wendet sich und ist fast rund um die Uhr aktiv, nur unterbrochen von kurzen Schlafphasen.',
    care: ['In der Regel seht ihr Praxis oder Hebamme etwa alle vier Wochen, in den letzten zwei Monaten zweimal im Monat. Mehr ist nur nötig, wenn es einen Grund gibt.'],
    ask: [['Welcher Sport ist für mich gut, und worauf soll ich achten?', 'Praxis'], ['Können wir Vorsorgetermine auch bei der Hebamme machen?', 'Hebamme']],
    myth: 'Sport ist in der Schwangerschaft gefährlich.',
    src: ['fp4', 'gba', 'msdf', 'msdk', 'fp3', 'gesunderl', 'sport']
  },
  13: {
    can: 'Sein Nervensystem legt jetzt die Grundlage für Reflexe, koordinierte Bewegungen und den Gleichgewichtssinn.',
    care: ['Hebammenhilfe ist schon in der Schwangerschaft eine Kassenleistung, Vorsorge und Beratung eingeschlossen.'],
    ask: [['Welche Schmerzmittel darf ich nehmen, falls ich welche brauche?', 'Praxis'], ['Wann sollen wir uns für einen Geburtsvorbereitungskurs anmelden?', 'Hebamme']],
    myth: 'Zum Zahnarzt erst nach der Geburt.',
    src: ['fp4', 'sgb5', 'gesund', 'msdf', 'vz']
  },
  14: {
    can: 'Die Fingernägel werden sichtbar, und aus weichem Knorpel bildet sich erstes Knochengewebe.',
    care: ['Grippeimpfung: Die STIKO empfiehlt sie allen Schwangeren ab dem zweiten Drittel, bei Grunderkrankungen wie Asthma oder Diabetes schon ab dem ersten.', 'Ansonsten Regeltermin mit Gewicht, Blutdruck, Urin und Herztönen.'],
    ask: [['Welche Impfungen empfehlen Sie mir in dieser Schwangerschaft?', 'Praxis'], ['Ist bei mir eine Grippeimpfung jetzt sinnvoll?', 'Praxis']],
    myth: 'Impfen in der Schwangerschaft schadet dem Baby.',
    src: ['fp4', 'rki', 'gba', 'sport', 'msdw', 'msdk', 'gesunderl', 'rkip']
  },
  15: {
    can: 'Einen Tag-Nacht-Rhythmus hat es noch nicht. Längere Schlafphasen kommen erst in einigen Monaten.',
    care: ['Eine Fruchtwasseruntersuchung ist ab etwa jetzt möglich. Die Kasse zahlt sie, wenn sie medizinisch begründet ist, und sie wird vorher ausführlich besprochen.'],
    ask: [['Gibt es bei uns einen Grund für weitere Untersuchungen?', 'Praxis'], ['Woran merke ich, dass mein Eisenwert zu niedrig ist?', 'Praxis']],
    myth: 'Jedes Kind kostet einen Zahn.',
    src: ['fp4', 'bioeg', 'msdw', 'msdk', 'gba', 'barmer', 'vz']
  },
  16: {
    can: 'Es kann schon am Daumen lutschen. Manche spüren in diesen Wochen die ersten leichten Bewegungen.',
    care: ['Regeltermin. Bei jedem Termin tastet die Praxis, wie hoch die Gebärmutter steht, und prüft die Herztöne.'],
    ask: [['Ab wann spüre ich das Baby, und wie fühlt sich das an?', 'Hebamme'], ['Ist mein Gewicht bisher im normalen Bereich?', 'Praxis']],
    myth: 'Handy und WLAN schaden dem Baby.',
    src: ['fp5', 'gba', 'sport', 'msdf', 'msdk', 'emf']
  },
  17: {
    can: 'Sein Geschmackssinn entwickelt sich. Ende des fünften Monats hat es sogar zehnmal mehr Geschmacksknospen als nach der Geburt.',
    care: ['Termin für das zweite Ultraschall-Screening ausmachen. Es liegt zwischen 18+0 und 21+6.'],
    ask: [['Machen wir den normalen oder den erweiterten Ultraschall?', 'Praxis'], ['Dürfen wir beim Ultraschall das Geschlecht erfahren, wenn wir wollen?', 'Praxis']],
    myth: 'Ibuprofen geht genauso gut wie Paracetamol.',
    src: ['fp5', 'gba', 'msdw', 'msdk', 'fp7', 'gesunderl']
  },
  18: {
    can: 'Es schläft und wacht im Wechsel, allerdings in viel kürzeren Abschnitten als ihr.',
    care: ['Zweites Ultraschall-Screening (18+0 bis 21+6): Herzschlag, Größe und zeitgerechte Entwicklung, Fruchtwassermenge und Lage der Plazenta. Ihr könnt wählen, ob zusätzlich die Organe systematisch angeschaut werden, dann bei besonders qualifizierten Ärzt:innen.'],
    ask: [['Wo liegt die Plazenta, und ist das in Ordnung so?', 'Praxis'], ['Ist alles so gewachsen, wie es soll?', 'Praxis']],
    myth: 'Das Geschlecht lässt sich beeinflussen.',
    src: ['fp5', 'gba', 'msdw', 'msdk', 'dakflug', 'barmer']
  },
  19: {
    can: 'Ohren, Nase, Mund und Augen sitzen an ihrem Platz. Im Ultraschall wirkt das Gesicht schon deutlich kindlich.',
    care: ['Feindiagnostik, also ein besonders gründlicher Organ-Ultraschall, ist um die 20. bis 22. Woche möglich. Bei Auffälligkeiten zahlt die Kasse die Abklärung.'],
    ask: [['Brauchen wir eine Feindiagnostik, oder reicht der normale Ultraschall?', 'Praxis'], ['Welche Geburtskliniken in der Nähe können Sie empfehlen?', 'Praxis']],
    myth: 'Gegen Rückenschmerzen in der Schwangerschaft kann man nichts tun.',
    src: ['fp5', 'bioeg', 'sport', 'msdw', 'msdk']
  },
  20: {
    can: 'Es kann die Fäuste ballen und mit der Nabelschnur spielen. Das ist gutes Training fürs Gehirn.',
    care: ['Falls das zweite Ultraschall-Screening noch aussteht: Es ist bis 21+6 vorgesehen.'],
    ask: [['Dürfen wir noch fliegen, und was brauche ich dafür?', 'Praxis'], ['Wann sollen wir uns in der Klinik anmelden?', 'Klinik']],
    myth: 'Fliegen ist in der Schwangerschaft verboten.',
    src: ['fp6', 'gba', 'unsw', 'msdk', 'fp7', 'msdp', 'dakflug']
  },
  21: {
    can: 'Es fängt an, seine Umgebung zu erspüren und zu begreifen, ganz wörtlich mit den Händen.',
    care: ['Letzte Woche für das zweite Ultraschall-Screening, es läuft bis 21+6.'],
    ask: [['Wie oft sollte ich das Baby ab jetzt spüren?', 'Hebamme'], ['Welche Kurse empfehlen Sie, und wann sollten wir buchen?', 'Hebamme']],
    myth: 'Wassereinlagerungen sind immer gefährlich.',
    src: ['fp6', 'gba', 'msdw', 'msdk', 'oedeme']
  },
  22: {
    can: 'Es turnt herum, Platz ist genug. Sitzt die Mutter sehr zusammengekrümmt, tritt es oft. Streicheln über den Bauch kann es beruhigen.',
    care: ['Der Zuckertest steht bald an. Zwischen 24+0 und 27+6 wird auf Schwangerschaftsdiabetes getestet. Für den ersten Test müsst ihr nicht nüchtern sein.'],
    ask: [['Wie läuft der Zuckertest ab, und wie lange dauert er?', 'Praxis'], ['Was kann ich gegen Rückenschmerzen tun?', 'Hebamme']],
    myth: 'Der Gurt im Auto ist gefährlich für das Baby.',
    src: ['fp6', 'gba', 'msdw', 'msdk', 'dakflug']
  },
  23: {
    can: 'Tagsüber wiegen es eure Bewegungen, und es schläft oft. Nachts, wenn die Mutter ruhig liegt, spürt man es dafür häufiger.',
    care: ['Zweiter Antikörpersuchtest im Blut zwischen 23+0 und 26+6. Er gehört für alle dazu, egal welche Blutgruppe.'],
    ask: [['Was mache ich bei Kopfschmerzen oder Fieber?', 'Praxis'], ['Woran erkenne ich vorzeitige Wehen?', 'Hebamme']],
    myth: 'Paracetamol in der Schwangerschaft verursacht Autismus.',
    src: ['fp6', 'gba', 'oedeme', 'msdw', 'msdk', 'ema', 'gesunderl']
  },
  24: {
    can: 'Sein Gehör nimmt jetzt Geräusche wahr. Zuerst vor allem Magen und Darm der Mutter, später auch Laute von draußen.',
    care: ['Zuckertest (24+0 bis 27+6): Ihr trinkt eine Lösung mit 50 g Zucker, nach einer Stunde wird Blut abgenommen. Ist der Wert erhöht, folgt ein zweiter Test nüchtern mit 75 g.'],
    ask: [['Was bedeutet es, wenn der Zuckertest auffällig ist?', 'Praxis'], ['Wie schnalle ich mich im Auto richtig an?', 'Hebamme']],
    myth: 'Herztöne mit einer App zu Hause zeigen, dass alles gut ist.',
    src: ['fp7', 'gba', 'oedeme', 'msdw', 'msdk', 'fp8', 'fp10', 'tommys']
  },
  25: {
    can: 'Es strampelt so, dass man manchmal einen kleinen Fuß oder Arm durch die Bauchdecke spürt.',
    care: ['Bei negativem Rhesusfaktor steht bald die Anti-D-Spritze an. Ein Bluttest (ab 11+0 möglich) kann vorher klären, ob das Baby überhaupt Rhesus-positiv ist. Er gehört zur Kassen-Vorsorge, gilt aber nur, wenn ihr ein Kind erwartet. Bei Zwillingen ist er laut Richtlinie noch nicht zuverlässig genug, dann bleibt es bei der Spritze.'],
    ask: [['Brauche ich die Anti-D-Spritze, oder testen wir erst das Baby?', 'Praxis'], ['Was ist bei Ausflügen und Freizeitparks noch okay?', 'Praxis']],
    myth: 'Viel Sodbrennen heißt, das Baby hat viele Haare.',
    src: ['fp7', 'gba', 'msdw', 'msdk', 'muschg', 'msdp', 'fp6', 'haar', 'utah']
  },
  26: {
    can: 'Die Augenlider öffnen sich, und es kann schon blinzeln.',
    care: ['Keuchhusten-Impfung: Die STIKO empfiehlt sie in jeder Schwangerschaft zu Beginn des letzten Drittels, bei erhöhtem Frühgeburtsrisiko schon im zweiten.'],
    ask: [['Wann ist der beste Zeitpunkt für die Keuchhusten-Impfung?', 'Praxis'], ['Was hilft gegen Sodbrennen?', 'Hebamme']],
    myth: 'Die Elternzeit muss man unterschrieben auf Papier einreichen.',
    src: ['fp7', 'rki', 'msdf', 'elternzeit']
  },
  27: {
    can: 'Sein Gesicht ist jetzt vollständig ausgebildet.',
    care: ['Anti-D-Spritze bei Rhesus-negativ zwischen 27+0 und 29+6, außer der Bluttest hat gezeigt, dass das Baby auch Rhesus-negativ ist (bei Zwillingen wird dieser Test nicht empfohlen).', 'Wer mit dem Baby zusammenlebt oder es betreut und seit über 10 Jahren keine Keuchhusten-Impfung hatte, sollte sich bis etwa 4 Wochen vor ET impfen lassen.'],
    ask: [['In welcher Lage soll ich ab jetzt am besten schlafen?', 'Hebamme'], ['Sind meine Impfungen im Mutterpass vollständig?', 'Praxis']],
    myth: 'Auf dem Rücken schlafen ist gefährlich.',
    src: ['fp7', 'gba', 'rkip', 'oedeme', 'msdf', 'msdk', 'aebschlaf', 'nhsschlaf']
  },
  28: {
    can: 'Es reagiert auf Licht, das durch die Bauchdecke dringt.',
    care: ['Drittes Ultraschall-Screening zwischen 28+0 und 31+6: Herzschlag, Größe und zeitgerechte Entwicklung und die Lage des Babys. Auffälligkeiten aus dem zweiten Screening werden noch einmal kontrolliert.'],
    ask: [['Wie liegt das Baby gerade, und ist das jetzt schon wichtig?', 'Praxis'], ['Welche Übungen für Bauch und Becken sind jetzt gut?', 'Hebamme']],
    myth: 'Man muss täglich die Tritte zählen.',
    src: ['fp8', 'gba', 'msdf', 'tommys']
  },
  29: {
    can: 'Es übt Atmen, indem es Fruchtwasser ein- und ausatmet. Davon bekommt es manchmal Schluckauf.',
    care: ['Falls noch nicht geschehen: drittes Ultraschall-Screening bis 31+6.', 'Gute Gelegenheit, den Mutterpass gemeinsam durchzugehen: Sind Blutwerte und Impfungen eingetragen?'],
    ask: [['Können Sie uns die Einträge im Mutterpass kurz erklären?', 'Praxis'], ['Wie bereiten wir unseren Hund auf das Baby vor?', 'Hebamme']],
    myth: 'Übungswehen heißen, dass es losgeht.',
    src: ['fp8', 'gba', 'msdw']
  },
  30: {
    can: 'Streicht ihr langsam mit warmen Händen über den Bauch, folgt es ihnen vielleicht.',
    care: ['Regeltermin: Gewicht, Blutdruck, Urin, Stand der Gebärmutter, Herztöne und Lage. Ab dem sechsten Monat wird auch der Eisenwert regelmäßig kontrolliert.'],
    ask: [['Wie bereite ich mich aufs Stillen vor?', 'Hebamme'], ['Was brauchen Sie von uns für die Anmeldung zur Geburt?', 'Klinik']],
    myth: 'Ein Kaiserschnitt ist der leichtere Weg.',
    src: ['fp8', 'gba', 'msdw', 'msdk', 'elterngeld', 'iqwigks', 'destatis']
  },
  31: {
    can: 'Auf Druck von außen, etwa bei einer Untersuchung, reagiert es manchmal mit abwehrenden Bewegungen.',
    care: ['Letzte Woche für das dritte Ultraschall-Screening (bis 31+6).', 'In den letzten zwei Monaten sind zwei Vorsorgetermine pro Monat vorgesehen.'],
    ask: [['Wann ist ein Kaiserschnitt nötig, und wie läuft er ab?', 'Klinik'], ['Wie läuft eine normale Geburt bei Ihnen ab?', 'Klinik']],
    myth: 'Ein Kaiserschnitt tut insgesamt weniger weh.',
    src: ['fp8', 'gba', 'msdw', 'elternzeit', 'iqwigks']
  },
  32: {
    can: 'Es nimmt im Schnitt rund 200 Gramm pro Woche zu. Das Polster hilft ihm nach der Geburt, Temperaturschwankungen auszugleichen.',
    care: ['Vorsorge jetzt etwa alle zwei Wochen. Ein CTG (Herzton-Wehen-Schreiber) ist laut Richtlinie nur bei bestimmten Anlässen vorgesehen.'],
    ask: [['Welche Möglichkeiten gegen Schmerzen gibt es bei der Geburt?', 'Klinik'], ['Wann bekommt man eine PDA, und gibt es Nachteile?', 'Klinik']],
    myth: 'Einmal Kaiserschnitt, immer Kaiserschnitt.',
    src: ['fp9', 'gba', 'msdf', 'fp8', 'msdk', 'iqwigks']
  },
  33: {
    can: 'Seine Lunge bildet jetzt einen Stoff, der dafür sorgt, dass sich die Lungenbläschen nach der Geburt entfalten.',
    care: ['Für das Mutterschaftsgeld braucht ihr eine Bescheinigung über den errechneten Termin. Die stellen Praxis oder Hebamme aus, damit beantragt ihr es bei der Krankenkasse.'],
    ask: [['Können Sie mir die Bescheinigung für das Mutterschaftsgeld ausstellen?', 'Praxis'], ['Ist bei uns eine natürliche Geburt möglich?', 'Klinik']],
    myth: 'Solange man stillt, wird man nicht schwanger.',
    src: ['fp9', 'famportal', 'unsw', 'msdk', 'gvat']
  },
  34: {
    can: 'Es schluckt Fruchtwasser und trainiert damit Magen, Nieren und Blase.',
    care: ['Der Mutterschutz beginnt 6 Wochen vor ET, also bei 34+0. Arbeiten ist ab jetzt nur noch erlaubt, wenn die Mutter es ausdrücklich will, und das kann sie jederzeit widerrufen.'],
    ask: [['Wie oft sollte sich das Baby jetzt bewegen?', 'Hebamme'], ['Wann sollen wir mit Wehen in die Klinik kommen?', 'Klinik']],
    myth: 'Vor der Geburt darf man im Mutterschutz gar nicht arbeiten.',
    src: ['fp9', 'muschg', 'msdf', 'famportal']
  },
  35: {
    can: 'Fast alle Babys, rund 95 von 100, drehen sich in diesen Wochen mit dem Kopf nach unten.',
    care: ['Ein Abstrich auf B-Streptokokken wird meist zwischen der 35. und 37. Woche gemacht. Er ist keine Regelleistung, manche Kassen zahlen ihn trotzdem. Fragt nach.'],
    ask: [['Machen wir den Abstrich auf B-Streptokokken?', 'Praxis'], ['Was hilft wirklich, damit die Geburt gut losgeht?', 'Hebamme']],
    myth: 'Hat sich der Bauch gesenkt, kommt das Baby in den nächsten Tagen.',
    src: ['fp9', 'dak', 'igel', 'unsw', 'msdk']
  },
  36: {
    can: 'Es nuckelt an den Fingern und schluckt Fruchtwasser. So trainiert es den Saugreflex fürs Trinken.',
    care: ['Bei jedem Termin wird die Lage des Babys geprüft. Liegt es mit dem Po nach unten, besprecht mit der Praxis, welche Möglichkeiten es gibt.'],
    ask: [['Liegt das Baby mit dem Kopf nach unten?', 'Praxis'], ['Woran merke ich, dass es wirklich losgeht?', 'Hebamme']],
    myth: 'Kurz vor der Geburt bewegt sich das Baby weniger.',
    src: ['fp10', 'gba', 'fp9', 'tommys']
  },
  37: {
    can: 'Sein Kopf hat jetzt einen Durchmesser von etwa zehn Zentimetern.',
    care: ['Vorsorge weiter etwa alle zwei Wochen, gern auch im Wechsel zwischen Hebamme und Praxis.'],
    ask: [['Was sollen wir tun, wenn die Fruchtblase platzt?', 'Hebamme'], ['Darf ich noch scharf essen oder Treppen steigen, und bringt das was?', 'Hebamme']],
    myth: 'Sex, Akupunktur oder Nachtkerzenöl bringen die Wehen in Gang.',
    src: ['fp10', 'gba', 'gesund', 'aok', 'msdk', 'tommys', 'iqwigein']
  },
  38: {
    can: 'Es bekommt von der Mutter Abwehrstoffe gegen Krankheiten mit, gegen die sie selbst immun ist. Dieser Nestschutz lässt im Lauf des ersten Lebensjahres nach.',
    care: ['Regeltermin. Fragt bei eurer Klinik, ob sie vor der Geburt noch Unterlagen oder ein Gespräch braucht.'],
    ask: [['Was passiert bei Ihnen direkt nach der Geburt mit dem Baby?', 'Klinik'], ['Kann mein Partner oder meine Partnerin die ganze Zeit dabei sein?', 'Klinik']],
    myth: 'Bei Vollmond kommen mehr Babys.',
    src: ['fp10', 'gba', 'iqwig', 'elterngeld', 'tommys', 'mond']
  },
  39: {
    can: 'Es ist fertig entwickelt und wartet. Was die Geburt genau auslöst, weiß man nicht. Vermutlich stimmen sich das Baby und die Hormone der Mutter ab.',
    care: ['Regeltermin. Wird der ET überschritten, wird enger kontrolliert. Fragt ruhig jetzt schon, wie das bei euch abläuft.'],
    ask: [['Wie geht es weiter, wenn der ET vorbei ist?', 'Praxis'], ['Ab wann reden wir über eine Einleitung?', 'Praxis']],
    myth: 'Das erste Kind kommt immer zu spät.',
    src: ['fp10', 'awmf', 'aok', 'pstg', 'tommys', 'msdk', 'iqwig']
  },
  40: {
    can: 'Es legt weiter zu, bis es losgeht. Die meisten Babys wiegen bei der Geburt 3000 bis 4000 Gramm und sind 48 bis 54 cm lang.',
    care: ['Nach dem ET wird meist alle 2 bis 3 Tage kontrolliert, mit CTG und einem Blick auf die Fruchtwassermenge.'],
    ask: [['Wie oft soll ich jetzt zur Kontrolle kommen?', 'Praxis'], ['Wie verhüten wir nach der Geburt, auch beim Stillen?', 'Hebamme']],
    myth: 'Nach dem ET wird sofort eingeleitet.',
    src: ['fp10', 'awmf', 'unsw', 'iqwig', 'tommys', 'msdk']
  },
  41: {
    can: 'Es darf sich Zeit lassen: Als übertragen gilt eine Schwangerschaft erst ab 42+0, und das ist sehr selten.',
    care: ['Ab 41+0 kann eine Einleitung angeboten werden, ab 41+3 wird sie empfohlen und ab 42+0 dringend empfohlen.'],
    ask: [['Wie läuft eine Einleitung bei Ihnen ab, und wie lange dauert sie?', 'Klinik'], ['Welche Methoden der Einleitung gibt es?', 'Klinik']],
    myth: 'Eine PDA macht dauerhafte Rückenschmerzen.',
    src: ['fp10', 'awmf', 'iqwig', 'tommys', 'msdk', 'iqwigpda']
  }
};
