import continentsOceansCP from "./continents_oceans/cp.json";
import continentsOceansCE1 from "./continents_oceans/ce1.json";
import continentsOceansCE2 from "./continents_oceans/ce2.json";
import continentsOceansCM1 from "./continents_oceans/cm1.json";
import continentsOceansCM2 from "./continents_oceans/cm2.json";
import reperesCP from "./reperes_geographiques/cp.json";
import reperesCE1 from "./reperes_geographiques/ce1.json";
import reperesCE2 from "./reperes_geographiques/ce2.json";
import reperesCM1 from "./reperes_geographiques/cm1.json";
import reperesCM2 from "./reperes_geographiques/cm2.json";
import lectureCarteCP from "./lecture_carte/cp.json";
import lectureCarteCE1 from "./lecture_carte/ce1.json";
import lectureCarteCE2 from "./lecture_carte/ce2.json";
import lectureCarteCM1 from "./lecture_carte/cm1.json";
import lectureCarteCM2 from "./lecture_carte/cm2.json";

export const GEOGRAPHY_REGISTRY = {
  continents_oceans: {
    CP: continentsOceansCP,
    CE1: continentsOceansCE1,
    CE2: continentsOceansCE2,
    CM1: continentsOceansCM1,
    CM2: continentsOceansCM2,
  },
  reperes_geographiques: {
    CP: reperesCP,
    CE1: reperesCE1,
    CE2: reperesCE2,
    CM1: reperesCM1,
    CM2: reperesCM2,
  },
  lecture_carte: {
    CP: lectureCarteCP,
    CE1: lectureCarteCE1,
    CE2: lectureCarteCE2,
    CM1: lectureCarteCM1,
    CM2: lectureCarteCM2,
  },
};
