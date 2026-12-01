import etatsMatiereCP from "./etats_matiere/cp.json";
import etatsMatiereCE1 from "./etats_matiere/ce1.json";
import etatsMatiereCE2 from "./etats_matiere/ce2.json";
import etatsMatiereCM1 from "./etats_matiere/cm1.json";
import etatsMatiereCM2 from "./etats_matiere/cm2.json";
import changementsEtatCP from "./changements_etat/cp.json";
import changementsEtatCE1 from "./changements_etat/ce1.json";
import changementsEtatCE2 from "./changements_etat/ce2.json";
import changementsEtatCM1 from "./changements_etat/cm1.json";
import changementsEtatCM2 from "./changements_etat/cm2.json";

export const SCIENCE_REGISTRY = {
  etats_matiere: {
    CP: etatsMatiereCP,
    CE1: etatsMatiereCE1,
    CE2: etatsMatiereCE2,
    CM1: etatsMatiereCM1,
    CM2: etatsMatiereCM2,
  },
  changements_etat: {
    CP: changementsEtatCP,
    CE1: changementsEtatCE1,
    CE2: changementsEtatCE2,
    CM1: changementsEtatCM1,
    CM2: changementsEtatCM2,
  },
};
