import periodesCP from "./periodes/cp.json";
import periodesCE1 from "./periodes/ce1.json";
import periodesCE2 from "./periodes/ce2.json";
import periodesCM1 from "./periodes/cm1.json";
import periodesCM2 from "./periodes/cm2.json";
import datesCP from "./dates/cp.json";
import datesCE1 from "./dates/ce1.json";
import datesCE2 from "./dates/ce2.json";
import datesCM1 from "./dates/cm1.json";
import datesCM2 from "./dates/cm2.json";
import evenementsCP from "./evenements/cp.json";
import evenementsCE1 from "./evenements/ce1.json";
import evenementsCE2 from "./evenements/ce2.json";
import evenementsCM1 from "./evenements/cm1.json";
import evenementsCM2 from "./evenements/cm2.json";
import caracteristiquesCP from "./caracteristiques/cp.json";
import caracteristiquesCE1 from "./caracteristiques/ce1.json";
import caracteristiquesCE2 from "./caracteristiques/ce2.json";
import caracteristiquesCM1 from "./caracteristiques/cm1.json";
import caracteristiquesCM2 from "./caracteristiques/cm2.json";

export const HISTORY_REGISTRY = {
  periodes: {
    CP: periodesCP,
    CE1: periodesCE1,
    CE2: periodesCE2,
    CM1: periodesCM1,
    CM2: periodesCM2,
  },
  dates: {
    CP: datesCP,
    CE1: datesCE1,
    CE2: datesCE2,
    CM1: datesCM1,
    CM2: datesCM2,
  },
  evenements: {
    CP: evenementsCP,
    CE1: evenementsCE1,
    CE2: evenementsCE2,
    CM1: evenementsCM1,
    CM2: evenementsCM2,
  },
  caracteristiques: {
    CP: caracteristiquesCP,
    CE1: caracteristiquesCE1,
    CE2: caracteristiquesCE2,
    CM1: caracteristiquesCM1,
    CM2: caracteristiquesCM2,
  },
};
