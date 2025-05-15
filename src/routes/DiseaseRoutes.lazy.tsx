
import { lazy, Suspense } from "react";
import { Route } from "react-router-dom";

const AcquiredHemophilia = lazy(() => import("../screens/Diseases/Details/AcquiredHemophilia"));
const Acromegaly = lazy(() => import("../screens/Diseases/Details/Acromegaly"));
const Agammaglobulinemia = lazy(() => import("../screens/Diseases/Details/Agammaglobulinemia"));
const AlopeciaAreata = lazy(() => import("../screens/Diseases/Details/AlopeciaAreata"));
const Amyloidosis = lazy(() => import("../screens/Diseases/Details/Amyloidosis"));
const AnkylosingSpondylitis = lazy(() => import("../screens/Diseases/Details/AnkylosingSpondylitis"));
const AntiNmdaReceptorEncephalitis = lazy(() => import("../screens/Diseases/Details/AntiNmdaReceptorEncephalitis"));
const AntiphospholipidSyndrome = lazy(() => import("../screens/Diseases/Details/AntiphospholipidSyndrome"));
const AplasticAnemia = lazy(() => import("../screens/Diseases/Details/AplasticAnemia"));
const Arteriosclerosis = lazy(() => import("../screens/Diseases/Details/Arteriosclerosis"));
const AutoimmuneAddisonsDisease = lazy(() => import("../screens/Diseases/Details/AutoimmuneAddisonsDisease"));
const AutoimmuneAngioedema = lazy(() => import("../screens/Diseases/Details/AutoimmuneAngioedema"));
const AutoimmuneAutonomicGanglionopathy = lazy(() => import("../screens/Diseases/Details/AutoimmuneAutonomicGanglionopathy"));
const AcuteDisseminatedEncephalomyelitis = lazy(() => import("../screens/Diseases/Details/AcuteDisseminatedEncephalomyelitis"));
const AutoimmuneGastritis = lazy(() => import("../screens/Diseases/Details/AutoimmuneGastritis"));
const AutoimmuneHemolyticAnemia = lazy(() => import("../screens/Diseases/Details/AutoimmuneHemolyticAnemia"));
const AutoimmuneHepatitis = lazy(() => import("../screens/Diseases/Details/AutoimmuneHepatitis"));
const AutoimmuneHyperlipidemia = lazy(() => import("../screens/Diseases/Details/AutoimmuneHyperlipidemia"));
const AutoimmuneHypophysitis = lazy(() => import("../screens/Diseases/Details/AutoimmuneHypophysitis"));
const AutoimmuneInnerEarDisease = lazy(() => import("../screens/Diseases/Details/AutoimmuneInnerEarDisease"));
const AutoimmuneLymphoproliferativeSyndrome = lazy(() => import("../screens/Diseases/Details/AutoimmuneLymphoproliferativeSyndrome"));
const AutoimmuneMyelofibrosis = lazy(() => import("../screens/Diseases/Details/AutoimmuneMyelofibrosis"));
const AutoimmuneMyocarditis = lazy(() => import("../screens/Diseases/Details/AutoimmuneMyocarditis"));
const AutoimmuneOophoritis = lazy(() => import("../screens/Diseases/Details/AutoimmuneOophoritis"));
const AutoimmunePancreatitis = lazy(() => import("../screens/Diseases/Details/AutoimmunePancreatitis"));
const AutoimmunePolyglandularSyndromes = lazy(() => import("../screens/Diseases/Details/AutoimmunePolyglandularSyndromes"));
const AutoimmuneProgesteroneDermatitis = lazy(() => import("../screens/Diseases/Details/AutoimmuneProgesteroneDermatitis"));
const AutoimmuneRetinopathy = lazy(() => import("../screens/Diseases/Details/AutoimmuneRetinopathy"));
const AutoimmuneSuddenSensorineuralHearingLoss = lazy(() => import("../screens/Diseases/Details/AutoimmuneSuddenSensorineuralHearingLoss"));
const BaloDisease = lazy(() => import("../screens/Diseases/Details/BaloDisease"));
const Behcets = lazy(() => import("../screens/Diseases/Details/Behcets"));
const BirdshotChorioretinopathy = lazy(() => import("../screens/Diseases/Details/BirdshotChorioretinopathy"));
const BullousPemphigoid = lazy(() => import("../screens/Diseases/Details/BullousPemphigoid"));
const CastlemanDisease = lazy(() => import("../screens/Diseases/Details/CastlemanDisease"));
const CeliacDisease = lazy(() => import("../screens/Diseases/Details/CeliacDisease"));
const ChagasDisease = lazy(() => import("../screens/Diseases/Details/ChagasDisease"));
const ChronicUrticaria = lazy(() => import("../screens/Diseases/Details/ChronicUrticaria"));
const ChronicInflammatoryDemyelinatingPolyneuropathy = lazy(() => import("../screens/Diseases/Details/ChronicInflammatoryDemyelinatingPolyneuropathy"));
const ChurgStraussSyndrome = lazy(() => import("../screens/Diseases/Details/ChurgStraussSyndrome"));
const CoganSyndrome = lazy(() => import("../screens/Diseases/Details/CoganSyndrome"));
const ColdAgglutininDisease = lazy(() => import("../screens/Diseases/Details/ColdAgglutininDisease"));
const CrestSyndrome = lazy(() => import("../screens/Diseases/Details/CrestSyndrome"));
const CrohnsDisease = lazy(() => import("../screens/Diseases/Details/CrohnsDisease"));
const CronkhiteCanadaSyndrome = lazy(() => import("../screens/Diseases/Details/CronkhiteCanadaSyndrome"));
const CryptogenicOrganizingPneumonia = lazy(() => import("../screens/Diseases/Details/CryptogenicOrganizingPneumonia"));
const DermatitisHerpetiformis = lazy(() => import("../screens/Diseases/Details/DermatitisHerpetiformis"));
const Dermatomyositis = lazy(() => import("../screens/Diseases/Details/Dermatomyositis"));
const DiscoidLupus = lazy(() => import("../screens/Diseases/Details/DiscoidLupus"));
const DresslersSyndrome = lazy(() => import("../screens/Diseases/Details/DresslersSyndrome"));
const Eczema = lazy(() => import("../screens/Diseases/Details/Eczema"));
const Endometriosis = lazy(() => import("../screens/Diseases/Details/Endometriosis"));
const EosinophilicEsophagitis = lazy(() => import("../screens/Diseases/Details/EosinophilicEsophagitis"));
const EosinophilicFasciitis = lazy(() => import("../screens/Diseases/Details/EosinophilicFasciitis"));
const ErythemaNodosum = lazy(() => import("../screens/Diseases/Details/ErythemaNodosum"));
const EssentialMixedCryoglobulinemia = lazy(() => import("../screens/Diseases/Details/EssentialMixedCryoglobulinemia"));
const EvansSyndrome = lazy(() => import("../screens/Diseases/Details/EvansSyndrome"));
const Fibromyalgia = lazy(() => import("../screens/Diseases/Details/Fibromyalgia"));
const FibrosingAlveolitis = lazy(() => import("../screens/Diseases/Details/FibrosingAlveolitis"));
const GiantCellArteritisTemporalArteritisHortonsDisease = lazy(() => import("../screens/Diseases/Details/GiantCellArteritisTemporalArteritisHortonsDisease"));
const GiantCellMyocarditis = lazy(() => import("../screens/Diseases/Details/GiantCellMyocarditis"));
const Glomerulonephritis = lazy(() => import("../screens/Diseases/Details/Glomerulonephritis"));
const GoodpasturesSyndrome = lazy(() => import("../screens/Diseases/Details/GoodpasturesSyndrome"));
const Wegeners = lazy(() => import("../screens/Diseases/Details/Wegeners"));
const GravesDisease = lazy(() => import("../screens/Diseases/Details/GravesDisease"));
const GuillainBarreSyndrome = lazy(() => import("../screens/Diseases/Details/GuillainBarreSyndrome"));
const HashimotosThyroiditis = lazy(() => import("../screens/Diseases/Details/HashimotosThyroiditis"));
const HenochSchonleinPurpura = lazy(() => import("../screens/Diseases/Details/HenochSchonleinPurpura"));
const HidradenitisSuppurativa = lazy(() => import("../screens/Diseases/Details/HidradenitisSuppurativa"));
const HurstsDisease = lazy(() => import("../screens/Diseases/Details/HurstsDisease"));
const Hypogammaglobulinemia = lazy(() => import("../screens/Diseases/Details/Hypogammaglobulinemia"));
const IgaNephropathy = lazy(() => import("../screens/Diseases/Details/IgaNephropathy"));
const Igg4RelatedSclerosingDisease = lazy(() => import("../screens/Diseases/Details/Igg4RelatedSclerosingDisease"));
const ImmuneThrombocytopenia = lazy(() => import("../screens/Diseases/Details/ImmuneThrombocytopenia"));
const ImmuneMediatedNecrotizingMyopathy = lazy(() => import("../screens/Diseases/Details/ImmuneMediatedNecrotizingMyopathy"));
const InclusionBodyMyositis = lazy(() => import("../screens/Diseases/Details/InclusionBodyMyositis"));
const InterstitialCystitis = lazy(() => import("../screens/Diseases/Details/InterstitialCystitis"));
const JuvenileIdiopathicArthritisStills = lazy(() => import("../screens/Diseases/Details/JuvenileIdiopathicArthritisStills"));
const KawasakiDisease = lazy(() => import("../screens/Diseases/Details/KawasakiDisease"));
const LambertEatonMyasthenicSyndrome = lazy(() => import("../screens/Diseases/Details/LambertEatonMyasthenicSyndrome"));
const LeukocytoclasticVasculitis = lazy(() => import("../screens/Diseases/Details/LeukocytoclasticVasculitis"));
const LichenPlanus = lazy(() => import("../screens/Diseases/Details/LichenPlanus"));
const LichenSclerosus = lazy(() => import("../screens/Diseases/Details/LichenSclerosus"));
const LinearIgadisease = lazy(() => import("../screens/Diseases/Details/LinearIgadisease"));
const LupusNephritis = lazy(() => import("../screens/Diseases/Details/LupusNephritis"));
const LymeDisease = lazy(() => import("../screens/Diseases/Details/LymeDisease"));
const MenierersDisease = lazy(() => import("../screens/Diseases/Details/MenierersDisease"));
const MicroscopicPolyangiitisAncaAssociatedVasculitis = lazy(() => import("../screens/Diseases/Details/MicroscopicPolyangiitisAncaAssociatedVasculitis"));
const MixedConnectiveTissueDisease = lazy(() => import("../screens/Diseases/Details/MixedConnectiveTissueDisease"));
const MucousMembranePemphigoid = lazy(() => import("../screens/Diseases/Details/MucousMembranePemphigoid"));
const MultipleSclerosis = lazy(() => import("../screens/Diseases/Details/MultipleSclerosis"));
const MeCfs = lazy(() => import("../screens/Diseases/Details/MeCfs"));
const MyastheniaGravis = lazy(() => import("../screens/Diseases/Details/MyastheniaGravis"));
const Narcolepsy = lazy(() => import("../screens/Diseases/Details/Narcolepsy"));
const NeuromyelitisOptica = lazy(() => import("../screens/Diseases/Details/NeuromyelitisOptica"));
const OpticNeuritis = lazy(() => import("../screens/Diseases/Details/OpticNeuritis"));
const PalindromicRheumatism = lazy(() => import("../screens/Diseases/Details/PalindromicRheumatism"));
const PalmoplantarPustulosis = lazy(() => import("../screens/Diseases/Details/PalmoplantarPustulosis"));
const ParaneoplasticCerebellarDegeneration = lazy(() => import("../screens/Diseases/Details/ParaneoplasticCerebellarDegeneration"));
const ParaneoplasticPemphigus = lazy(() => import("../screens/Diseases/Details/ParaneoplasticPemphigus"));
const ParoxysmalNocturnalHemoglobinuria = lazy(() => import("../screens/Diseases/Details/ParoxysmalNocturnalHemoglobinuria"));
const ParryRombergSyndrome = lazy(() => import("../screens/Diseases/Details/ParryRombergSyndrome"));
const ParsonageTurnerSyndrome = lazy(() => import("../screens/Diseases/Details/ParsonageTurnerSyndrome"));
const PemphigoidGestationis = lazy(() => import("../screens/Diseases/Details/PemphigoidGestationis"));
const PemphigusFoliaceus = lazy(() => import("../screens/Diseases/Details/PemphigusFoliaceus"));
const PemphigusVulgaris = lazy(() => import("../screens/Diseases/Details/PemphigusVulgaris"));
const PerniciousAnemia = lazy(() => import("../screens/Diseases/Details/PerniciousAnemia"));
const PityriasisLichenoidesEtVarioliformisAcutaPleva = lazy(() => import("../screens/Diseases/Details/PityriasisLichenoidesEtVarioliformisAcutaPleva"));
const PoemsSyndrome = lazy(() => import("../screens/Diseases/Details/PoemsSyndrome"));
const PolyarteritisNodosa = lazy(() => import("../screens/Diseases/Details/PolyarteritisNodosa"));
const PolymyalgiaRheumatica = lazy(() => import("../screens/Diseases/Details/PolymyalgiaRheumatica"));
const Polymyositis = lazy(() => import("../screens/Diseases/Details/Polymyositis"));
const PosturalOrthostaticTachycardiaSyndrome = lazy(() => import("../screens/Diseases/Details/PosturalOrthostaticTachycardiaSyndrome"));
const PrimaryBiliaryCirrhosis = lazy(() => import("../screens/Diseases/Details/PrimaryBiliaryCirrhosis"));
const PrimarySclerosingCholangitis = lazy(() => import("../screens/Diseases/Details/PrimarySclerosingCholangitis"));
const Psoriasis = lazy(() => import("../screens/Diseases/Details/Psoriasis"));
const PsoriaticArthritis = lazy(() => import("../screens/Diseases/Details/PsoriaticArthritis"));
const PureRedCellAplasia = lazy(() => import("../screens/Diseases/Details/PureRedCellAplasia"));
const PyodermaGangrenosum = lazy(() => import("../screens/Diseases/Details/PyodermaGangrenosum"));
const RaynaudsSyndrome = lazy(() => import("../screens/Diseases/Details/RaynaudsSyndrome"));
const ReactiveArthritis = lazy(() => import("../screens/Diseases/Details/ReactiveArthritis"));
const RelapsingPolychondritis = lazy(() => import("../screens/Diseases/Details/RelapsingPolychondritis"));
const RheumaticFever = lazy(() => import("../screens/Diseases/Details/RheumaticFever"));
const RheumatoidArthritis = lazy(() => import("../screens/Diseases/Details/RheumatoidArthritis"));
const Sarcoidosis = lazy(() => import("../screens/Diseases/Details/Sarcoidosis"));
const SchmidtSyndrome = lazy(() => import("../screens/Diseases/Details/SchmidtSyndrome"));
const Scleritis = lazy(() => import("../screens/Diseases/Details/Scleritis"));
const Scleroderma = lazy(() => import("../screens/Diseases/Details/Scleroderma"));
const SjogrenSyndrome = lazy(() => import("../screens/Diseases/Details/SjogrenSyndrome"));
const SmallFiberSensoryNeuropathy = lazy(() => import("../screens/Diseases/Details/SmallFiberSensoryNeuropathy"));
const SydenhamsChorea = lazy(() => import("../screens/Diseases/Details/SydenhamsChorea"));
const SystemicLupusErythematosus = lazy(() => import("../screens/Diseases/Details/SystemicLupusErythematosus"));
const TakayasuArteritis = lazy(() => import("../screens/Diseases/Details/TakayasuArteritis"));
const TesticularAutoimmunity = lazy(() => import("../screens/Diseases/Details/TesticularAutoimmunity"));
const ThyroidEyeDiseaseGravesOphthalmopathyThyroidAssociatedOrbitopathy = lazy(() => import("../screens/Diseases/Details/ThyroidEyeDiseaseGravesOphthalmopathyThyroidAssociatedOrbitopathy"));
const Type1DiabetesInsulinDependentDiabetes = lazy(() => import("../screens/Diseases/Details/Type1DiabetesInsulinDependentDiabetes"));
const UlcerativeColitis = lazy(() => import("../screens/Diseases/Details/UlcerativeColitis"));
const UndifferentiatedConnectiveTissueDisease = lazy(() => import("../screens/Diseases/Details/UndifferentiatedConnectiveTissueDisease"));
const Vitiligo = lazy(() => import("../screens/Diseases/Details/Vitiligo"));
const AutoimmuneHypoparathyroidism = lazy(() => import("../screens/Diseases/Details/AutoimmuneHypoparathyroidism"));
const AdrenalInsufficiency = lazy(() => import("../screens/Diseases/Details/Chronic/AdrenalInsufficiency"));
const AllergyAsthma = lazy(() => import("../screens/Diseases/Details/Chronic/AllergyAsthma"));
const Arthritis = lazy(() => import("../screens/Diseases/Details/Chronic/Arthritis"));
const AutoimmuneDisorders = lazy(() => import("../screens/Diseases/Details/Chronic/AutoimmuneDisorders"));
const Cancer = lazy(() => import("../screens/Diseases/Details/Chronic/Cancer"));
//const CeliacDisease = lazy(() => import("../screens/Diseases/Details/Chronic/CeliacDisease"));
const ConstipationDiarrhea = lazy(() => import("../screens/Diseases/Details/Chronic/ConstipationDiarrhea"));
const ChronicFatigue = lazy(() => import("../screens/Diseases/Details/Chronic/ChronicFatigue"));
const ChronicPainAndFibromyalgia = lazy(() => import("../screens/Diseases/Details/Chronic/ChronicPainAndFibromyalgia"));
const CrohnSDisease = lazy(() => import("../screens/Diseases/Details/Chronic/CrohnSDisease"));
const Diabetes = lazy(() => import("../screens/Diseases/Details/Chronic/Diabetes"));
const EczemaDermatitis = lazy(() => import("../screens/Diseases/Details/Chronic/EczemaDermatitis"));
//const Endometriosis = lazy(() => import("../screens/Diseases/Details/Chronic/Endometriosis"));
const EnvironmentalToxins = lazy(() => import("../screens/Diseases/Details/Chronic/EnvironmentalToxins"));
const GerdAcidReflux = lazy(() => import("../screens/Diseases/Details/Chronic/GerdAcidReflux"));
const HeartDiseaseAndStroke = lazy(() => import("../screens/Diseases/Details/Chronic/HeartDiseaseAndStroke"));
const HighBloodPressure = lazy(() => import("../screens/Diseases/Details/Chronic/HighBloodPressure"));
const HighCholesterol = lazy(() => import("../screens/Diseases/Details/Chronic/HighCholesterol"));
const Infertility = lazy(() => import("../screens/Diseases/Details/Chronic/Infertility"));
const IrregularPainfulMenses = lazy(() => import("../screens/Diseases/Details/Chronic/IrregularPainfulMenses"));
const InterstitialCystitisRecurrentUtiS = lazy(() => import("../screens/Diseases/Details/Chronic/InterstitialCystitisRecurrentUtiS"));
const IrritableBowelSyndromeIbs = lazy(() => import("../screens/Diseases/Details/Chronic/IrritableBowelSyndromeIbs"));
const Menopause = lazy(() => import("../screens/Diseases/Details/Chronic/Menopause"));
const MetabolicSyndrome = lazy(() => import("../screens/Diseases/Details/Chronic/MetabolicSyndrome"));
const MigrainesHeadaches = lazy(() => import("../screens/Diseases/Details/Chronic/MigrainesHeadaches"));
const Neurodegeneration = lazy(() => import("../screens/Diseases/Details/Chronic/Neurodegeneration"));
const Obesity = lazy(() => import("../screens/Diseases/Details/Chronic/Obesity"));
const OncologySupport = lazy(() => import("../screens/Diseases/Details/Chronic/OncologySupport"));
const Osteoporosis = lazy(() => import("../screens/Diseases/Details/Chronic/Osteoporosis"));
const PcosPolycysticOvarianSyndrome = lazy(() => import("../screens/Diseases/Details/Chronic/PcosPolycysticOvarianSyndrome"));
const SkinDiseases = lazy(() => import("../screens/Diseases/Details/Chronic/SkinDiseases"));
const SleepProblems = lazy(() => import("../screens/Diseases/Details/Chronic/SleepProblems"));
const ThyroidDisordersHashimotoS = lazy(() => import("../screens/Diseases/Details/Chronic/ThyroidDisordersHashimotoS"));
//const UlcerativeColitis = lazy(() => import("../screens/Diseases/Details/Chronic/UlcerativeColitis"));

const diseaseRoutes = [
  <Route path="/diseases/acquired-hemophilia" element={
    <Suspense fallback={<div>Loading Acquired hemophilia...</div>}>
      <AcquiredHemophilia />
    </Suspense>
  } />,
  <Route path="/diseases/acromegaly" element={
    <Suspense fallback={<div>Loading Acromegaly...</div>}>
      <Acromegaly />
    </Suspense>
  } />,
  <Route path="/diseases/agammaglobulinemia" element={
    <Suspense fallback={<div>Loading Agammaglobulinemia...</div>}>
      <Agammaglobulinemia />
    </Suspense>
  } />,
  <Route path="/diseases/alopecia-areata" element={
    <Suspense fallback={<div>Loading Alopecia areata...</div>}>
      <AlopeciaAreata />
    </Suspense>
  } />,
  <Route path="/diseases/amyloidosis" element={
    <Suspense fallback={<div>Loading Amyloidosis...</div>}>
      <Amyloidosis />
    </Suspense>
  } />,
  <Route path="/diseases/ankylosing-spondylitis" element={
    <Suspense fallback={<div>Loading Ankylosing spondylitis...</div>}>
      <AnkylosingSpondylitis />
    </Suspense>
  } />,
  <Route path="/diseases/anti-nmda-receptor-encephalitis" element={
    <Suspense fallback={<div>Loading Anti-NMDA receptor encephalitis...</div>}>
      <AntiNmdaReceptorEncephalitis />
    </Suspense>
  } />,
  <Route path="/diseases/antiphospholipid-syndrome" element={
    <Suspense fallback={<div>Loading Antiphospholipid syndrome...</div>}>
      <AntiphospholipidSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/aplastic-anemia" element={
    <Suspense fallback={<div>Loading Aplastic anemia...</div>}>
      <AplasticAnemia />
    </Suspense>
  } />,
  <Route path="/diseases/arteriosclerosis" element={
    <Suspense fallback={<div>Loading Arteriosclerosis...</div>}>
      <Arteriosclerosis />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-addisons-disease" element={
    <Suspense fallback={<div>Loading Autoimmune Addison’s disease...</div>}>
      <AutoimmuneAddisonsDisease />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-angioedema" element={
    <Suspense fallback={<div>Loading Autoimmune angioedema...</div>}>
      <AutoimmuneAngioedema />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-autonomic-ganglionopathy" element={
    <Suspense fallback={<div>Loading Autoimmune autonomic ganglionopathy...</div>}>
      <AutoimmuneAutonomicGanglionopathy />
    </Suspense>
  } />,
  <Route path="/diseases/acute-disseminated-encephalomyelitis" element={
    <Suspense fallback={<div>Loading Autoimmune encephalitis / acute disseminated encephalomyelitis (ADEM)...</div>}>
      <AcuteDisseminatedEncephalomyelitis />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-gastritis" element={
    <Suspense fallback={<div>Loading Autoimmune gastritis...</div>}>
      <AutoimmuneGastritis />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-hemolytic-anemia" element={
    <Suspense fallback={<div>Loading Autoimmune hemolytic anemia...</div>}>
      <AutoimmuneHemolyticAnemia />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-hepatitis" element={
    <Suspense fallback={<div>Loading Autoimmune hepatitis...</div>}>
      <AutoimmuneHepatitis />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-hyperlipidemia" element={
    <Suspense fallback={<div>Loading Autoimmune hyperlipidemia...</div>}>
      <AutoimmuneHyperlipidemia />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-hypophysitis" element={
    <Suspense fallback={<div>Loading Autoimmune hypophysitis / lymphocytic hypophysitis...</div>}>
      <AutoimmuneHypophysitis />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-inner-ear-disease" element={
    <Suspense fallback={<div>Loading Autoimmune inner ear disease...</div>}>
      <AutoimmuneInnerEarDisease />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-lymphoproliferative-syndrome" element={
    <Suspense fallback={<div>Loading Autoimmune lymphoproliferative syndrome...</div>}>
      <AutoimmuneLymphoproliferativeSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-myelofibrosis" element={
    <Suspense fallback={<div>Loading Autoimmune myelofibrosis...</div>}>
      <AutoimmuneMyelofibrosis />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-myocarditis" element={
    <Suspense fallback={<div>Loading Autoimmune myocarditis...</div>}>
      <AutoimmuneMyocarditis />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-oophoritis" element={
    <Suspense fallback={<div>Loading Autoimmune oophoritis...</div>}>
      <AutoimmuneOophoritis />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-pancreatitis" element={
    <Suspense fallback={<div>Loading Autoimmune pancreatitis...</div>}>
      <AutoimmunePancreatitis />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-polyglandular-syndromes" element={
    <Suspense fallback={<div>Loading Autoimmune polyglandular syndromes...</div>}>
      <AutoimmunePolyglandularSyndromes />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-progesterone-dermatitis" element={
    <Suspense fallback={<div>Loading Autoimmune progesterone dermatitis...</div>}>
      <AutoimmuneProgesteroneDermatitis />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-retinopathy" element={
    <Suspense fallback={<div>Loading Autoimmune retinopathy...</div>}>
      <AutoimmuneRetinopathy />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-sudden-sensorineural-hearing-loss" element={
    <Suspense fallback={<div>Loading Autoimmune sudden sensorineural hearing loss...</div>}>
      <AutoimmuneSuddenSensorineuralHearingLoss />
    </Suspense>
  } />,
  <Route path="/diseases/balo-disease" element={
    <Suspense fallback={<div>Loading Balo disease / concentric sclerosis...</div>}>
      <BaloDisease />
    </Suspense>
  } />,
  <Route path="/diseases/behcets" element={
    <Suspense fallback={<div>Loading Behçet’s disease...</div>}>
      <Behcets />
    </Suspense>
  } />,
  <Route path="/diseases/birdshot-chorioretinopathy" element={
    <Suspense fallback={<div>Loading Birdshot chorioretinopathy...</div>}>
      <BirdshotChorioretinopathy />
    </Suspense>
  } />,
  <Route path="/diseases/bullous-pemphigoid" element={
    <Suspense fallback={<div>Loading Bullous pemphigoid...</div>}>
      <BullousPemphigoid />
    </Suspense>
  } />,
  <Route path="/diseases/castleman-disease" element={
    <Suspense fallback={<div>Loading Castleman disease...</div>}>
      <CastlemanDisease />
    </Suspense>
  } />,
  <Route path="/diseases/celiac-disease" element={
    <Suspense fallback={<div>Loading Celiac disease...</div>}>
      <CeliacDisease />
    </Suspense>
  } />,
  <Route path="/diseases/chagas-disease" element={
    <Suspense fallback={<div>Loading Chagas disease...</div>}>
      <ChagasDisease />
    </Suspense>
  } />,
  <Route path="/diseases/chronic-urticaria" element={
    <Suspense fallback={<div>Loading Chronic autoimmune urticaria...</div>}>
      <ChronicUrticaria />
    </Suspense>
  } />,
  <Route path="/diseases/chronic-inflammatory-demyelinating-polyneuropathy" element={
    <Suspense fallback={<div>Loading Chronic inflammatory demyelinating polyneuropathy...</div>}>
      <ChronicInflammatoryDemyelinatingPolyneuropathy />
    </Suspense>
  } />,
  <Route path="/diseases/churg-strauss-syndrome" element={
    <Suspense fallback={<div>Loading Churg-Strauss syndrome...</div>}>
      <ChurgStraussSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/cogan-syndrome" element={
    <Suspense fallback={<div>Loading Cogan’s syndrome...</div>}>
      <CoganSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/cold-agglutinin-disease" element={
    <Suspense fallback={<div>Loading Cold agglutinin disease...</div>}>
      <ColdAgglutininDisease />
    </Suspense>
  } />,
  <Route path="/diseases/crest-syndrome" element={
    <Suspense fallback={<div>Loading CREST syndrome...</div>}>
      <CrestSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/crohns-disease" element={
    <Suspense fallback={<div>Loading Crohn’s disease...</div>}>
      <CrohnsDisease />
    </Suspense>
  } />,
  <Route path="/diseases/cronkhite-canada-syndrome" element={
    <Suspense fallback={<div>Loading Cronkhite-Canada syndrome...</div>}>
      <CronkhiteCanadaSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/cryptogenic-organizing-pneumonia" element={
    <Suspense fallback={<div>Loading Cryptogenic organizing pneumonia...</div>}>
      <CryptogenicOrganizingPneumonia />
    </Suspense>
  } />,
  <Route path="/diseases/dermatitis-herpetiformis" element={
    <Suspense fallback={<div>Loading Dermatitis herpetiformis...</div>}>
      <DermatitisHerpetiformis />
    </Suspense>
  } />,
  <Route path="/diseases/dermatomyositis" element={
    <Suspense fallback={<div>Loading Dermatomyositis...</div>}>
      <Dermatomyositis />
    </Suspense>
  } />,
  <Route path="/diseases/discoid-lupus" element={
    <Suspense fallback={<div>Loading Discoid lupus...</div>}>
      <DiscoidLupus />
    </Suspense>
  } />,
  <Route path="/diseases/dresslers-syndrome" element={
    <Suspense fallback={<div>Loading Dressler’s syndrome...</div>}>
      <DresslersSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/eczema" element={
    <Suspense fallback={<div>Loading Eczema / atopic dermatitis...</div>}>
      <Eczema />
    </Suspense>
  } />,
  <Route path="/diseases/endometriosis" element={
    <Suspense fallback={<div>Loading Endometriosis...</div>}>
      <Endometriosis />
    </Suspense>
  } />,
  <Route path="/diseases/eosinophilic-esophagitis" element={
    <Suspense fallback={<div>Loading Eosinophilic esophagitis / eosinophilic gastroenteritis...</div>}>
      <EosinophilicEsophagitis />
    </Suspense>
  } />,
  <Route path="/diseases/eosinophilic-fasciitis" element={
    <Suspense fallback={<div>Loading Eosinophilic fasciitis...</div>}>
      <EosinophilicFasciitis />
    </Suspense>
  } />,
  <Route path="/diseases/erythema-nodosum" element={
    <Suspense fallback={<div>Loading Erythema nodosum...</div>}>
      <ErythemaNodosum />
    </Suspense>
  } />,
  <Route path="/diseases/essential-mixed-cryoglobulinemia" element={
    <Suspense fallback={<div>Loading Essential mixed cryoglobulinemia...</div>}>
      <EssentialMixedCryoglobulinemia />
    </Suspense>
  } />,
  <Route path="/diseases/evans-syndrome" element={
    <Suspense fallback={<div>Loading Evans syndrome...</div>}>
      <EvansSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/fibromyalgia" element={
    <Suspense fallback={<div>Loading Fibromyalgia...</div>}>
      <Fibromyalgia />
    </Suspense>
  } />,
  <Route path="/diseases/fibrosing-alveolitis" element={
    <Suspense fallback={<div>Loading Fibrosing alveolitis / idiopathic pulmonary fibrosis...</div>}>
      <FibrosingAlveolitis />
    </Suspense>
  } />,
  <Route path="/diseases/giant-cell-arteritis-temporal-arteritis-hortons-disease" element={
    <Suspense fallback={<div>Loading Giant cell arteritis / temporal arteritis / Horton’s disease...</div>}>
      <GiantCellArteritisTemporalArteritisHortonsDisease />
    </Suspense>
  } />,
  <Route path="/diseases/giant-cell-myocarditis" element={
    <Suspense fallback={<div>Loading Giant cell myocarditis...</div>}>
      <GiantCellMyocarditis />
    </Suspense>
  } />,
  <Route path="/diseases/glomerulonephritis" element={
    <Suspense fallback={<div>Loading Glomerulonephritis...</div>}>
      <Glomerulonephritis />
    </Suspense>
  } />,
  <Route path="/diseases/goodpastures-syndrome" element={
    <Suspense fallback={<div>Loading Goodpasture’s syndrome / anti-GBM / anti-TBM disease...</div>}>
      <GoodpasturesSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/wegeners" element={
    <Suspense fallback={<div>Loading Granulomatosis with polyangiitis / Wegener’s granulomatosis...</div>}>
      <Wegeners />
    </Suspense>
  } />,
  <Route path="/diseases/graves-disease" element={
    <Suspense fallback={<div>Loading Graves’ disease...</div>}>
      <GravesDisease />
    </Suspense>
  } />,
  <Route path="/diseases/guillain-barre-syndrome" element={
    <Suspense fallback={<div>Loading Guillain-Barrè syndrome...</div>}>
      <GuillainBarreSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/hashimotos-thyroiditis" element={
    <Suspense fallback={<div>Loading Hashimoto’s thyroiditis / autoimmune thyroiditis...</div>}>
      <HashimotosThyroiditis />
    </Suspense>
  } />,
  <Route path="/diseases/henoch-schonlein-purpura" element={
    <Suspense fallback={<div>Loading Henoch-Schonlein purpura...</div>}>
      <HenochSchonleinPurpura />
    </Suspense>
  } />,
  <Route path="/diseases/hidradenitis-suppurativa" element={
    <Suspense fallback={<div>Loading Hidradenitis suppurativa...</div>}>
      <HidradenitisSuppurativa />
    </Suspense>
  } />,
  <Route path="/diseases/hursts-disease" element={
    <Suspense fallback={<div>Loading Hurst’s disease / acute hemorrhagic leukoencephalitis...</div>}>
      <HurstsDisease />
    </Suspense>
  } />,
  <Route path="/diseases/hypogammaglobulinemia" element={
    <Suspense fallback={<div>Loading Hypogammaglobulinemia...</div>}>
      <Hypogammaglobulinemia />
    </Suspense>
  } />,
  <Route path="/diseases/iga-nephropathy" element={
    <Suspense fallback={<div>Loading IgA nephropathy...</div>}>
      <IgaNephropathy />
    </Suspense>
  } />,
  <Route path="/diseases/igg4-related-sclerosing-disease" element={
    <Suspense fallback={<div>Loading IgG4-related sclerosing disease...</div>}>
      <Igg4RelatedSclerosingDisease />
    </Suspense>
  } />,
  <Route path="/diseases/immune-thrombocytopenia" element={
    <Suspense fallback={<div>Loading Immune thrombocytopenia / autoimmune thrombocytopenia purpura...</div>}>
      <ImmuneThrombocytopenia />
    </Suspense>
  } />,
  <Route path="/diseases/immune-mediated-necrotizing-myopathy" element={
    <Suspense fallback={<div>Loading Immune-mediated necrotizing myopathy...</div>}>
      <ImmuneMediatedNecrotizingMyopathy />
    </Suspense>
  } />,
  <Route path="/diseases/inclusion-body-myositis" element={
    <Suspense fallback={<div>Loading Inclusion body myositis...</div>}>
      <InclusionBodyMyositis />
    </Suspense>
  } />,
  <Route path="/diseases/interstitial-cystitis" element={
    <Suspense fallback={<div>Loading Interstitial cystitis...</div>}>
      <InterstitialCystitis />
    </Suspense>
  } />,
  <Route path="/diseases/juvenile-idiopathic-arthritis-stills" element={
    <Suspense fallback={<div>Loading Juvenile idiopathic arthritis / adult-onset Still’s disease...</div>}>
      <JuvenileIdiopathicArthritisStills />
    </Suspense>
  } />,
  <Route path="/diseases/kawasaki-disease" element={
    <Suspense fallback={<div>Loading Kawasaki disease...</div>}>
      <KawasakiDisease />
    </Suspense>
  } />,
  <Route path="/diseases/lambert-eaton-myasthenic-syndrome" element={
    <Suspense fallback={<div>Loading Lambert-Eaton myasthenic syndrome...</div>}>
      <LambertEatonMyasthenicSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/leukocytoclastic-vasculitis" element={
    <Suspense fallback={<div>Loading Leukocytoclastic vasculitis...</div>}>
      <LeukocytoclasticVasculitis />
    </Suspense>
  } />,
  <Route path="/diseases/lichen-planus" element={
    <Suspense fallback={<div>Loading Lichen planus...</div>}>
      <LichenPlanus />
    </Suspense>
  } />,
  <Route path="/diseases/lichen-sclerosus" element={
    <Suspense fallback={<div>Loading Lichen sclerosus...</div>}>
      <LichenSclerosus />
    </Suspense>
  } />,
  <Route path="/diseases/linear-igadisease" element={
    <Suspense fallback={<div>Loading Linear IgA disease...</div>}>
      <LinearIgadisease />
    </Suspense>
  } />,
  <Route path="/diseases/lupus-nephritis" element={
    <Suspense fallback={<div>Loading Lupus nephritis...</div>}>
      <LupusNephritis />
    </Suspense>
  } />,
  <Route path="/diseases/lyme-disease" element={
    <Suspense fallback={<div>Loading Lyme disease...</div>}>
      <LymeDisease />
    </Suspense>
  } />,
  <Route path="/diseases/menierers-disease" element={
    <Suspense fallback={<div>Loading Ménière’s disease...</div>}>
      <MenierersDisease />
    </Suspense>
  } />,
  <Route path="/diseases/microscopic-polyangiitis-anca-associated-vasculitis" element={
    <Suspense fallback={<div>Loading Microscopic polyangiitis / ANCA-associated vasculitis...</div>}>
      <MicroscopicPolyangiitisAncaAssociatedVasculitis />
    </Suspense>
  } />,
  <Route path="/diseases/mixed-connective-tissue-disease" element={
    <Suspense fallback={<div>Loading Mixed connective tissue disease...</div>}>
      <MixedConnectiveTissueDisease />
    </Suspense>
  } />,
  <Route path="/diseases/mucous-membrane-pemphigoid" element={
    <Suspense fallback={<div>Loading Mucous membrane pemphigoid / ocular cicatricial pemphigoid...</div>}>
      <MucousMembranePemphigoid />
    </Suspense>
  } />,
  <Route path="/diseases/multiple-sclerosis" element={
    <Suspense fallback={<div>Loading Multiple sclerosis...</div>}>
      <MultipleSclerosis />
    </Suspense>
  } />,
  <Route path="/diseases/me-cfs" element={
    <Suspense fallback={<div>Loading Myalgic encephalomyelitis / chronic fatigue syndrome...</div>}>
      <MeCfs />
    </Suspense>
  } />,
  <Route path="/diseases/myasthenia-gravis" element={
    <Suspense fallback={<div>Loading Myasthenia gravis...</div>}>
      <MyastheniaGravis />
    </Suspense>
  } />,
  <Route path="/diseases/narcolepsy" element={
    <Suspense fallback={<div>Loading Narcolepsy...</div>}>
      <Narcolepsy />
    </Suspense>
  } />,
  <Route path="/diseases/neuromyelitis-optica" element={
    <Suspense fallback={<div>Loading Neuromyelitis optica / Devic’s disease...</div>}>
      <NeuromyelitisOptica />
    </Suspense>
  } />,
  <Route path="/diseases/optic-neuritis" element={
    <Suspense fallback={<div>Loading Optic Neuritis...</div>}>
      <OpticNeuritis />
    </Suspense>
  } />,
  <Route path="/diseases/palindromic-rheumatism" element={
    <Suspense fallback={<div>Loading Palindromic rheumatism...</div>}>
      <PalindromicRheumatism />
    </Suspense>
  } />,
  <Route path="/diseases/palmoplantar-pustulosis" element={
    <Suspense fallback={<div>Loading Palmoplantar pustulosis...</div>}>
      <PalmoplantarPustulosis />
    </Suspense>
  } />,
  <Route path="/diseases/paraneoplastic-cerebellar-degeneration" element={
    <Suspense fallback={<div>Loading Paraneoplastic cerebellar degeneration...</div>}>
      <ParaneoplasticCerebellarDegeneration />
    </Suspense>
  } />,
  <Route path="/diseases/paraneoplastic-pemphigus" element={
    <Suspense fallback={<div>Loading Paraneoplastic pemphigus...</div>}>
      <ParaneoplasticPemphigus />
    </Suspense>
  } />,
  <Route path="/diseases/paroxysmal-nocturnal-hemoglobinuria" element={
    <Suspense fallback={<div>Loading Paroxysmal nocturnal hemoglobinuria...</div>}>
      <ParoxysmalNocturnalHemoglobinuria />
    </Suspense>
  } />,
  <Route path="/diseases/parry-romberg-syndrome" element={
    <Suspense fallback={<div>Loading Parry-Romberg syndrome / hemifacial atrophy / progressive facial hemiatrophy...</div>}>
      <ParryRombergSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/parsonage-turner-syndrome" element={
    <Suspense fallback={<div>Loading Parsonage-Turner syndrome...</div>}>
      <ParsonageTurnerSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/pemphigoid-gestationis" element={
    <Suspense fallback={<div>Loading Pemphigoid gestationis / herpes gestationis...</div>}>
      <PemphigoidGestationis />
    </Suspense>
  } />,
  <Route path="/diseases/pemphigus-foliaceus" element={
    <Suspense fallback={<div>Loading Pemphigus foliaceus...</div>}>
      <PemphigusFoliaceus />
    </Suspense>
  } />,
  <Route path="/diseases/pemphigus-vulgaris" element={
    <Suspense fallback={<div>Loading Pemphigus vulgaris...</div>}>
      <PemphigusVulgaris />
    </Suspense>
  } />,
  <Route path="/diseases/pernicious-anemia" element={
    <Suspense fallback={<div>Loading Pernicious anemia...</div>}>
      <PerniciousAnemia />
    </Suspense>
  } />,
  <Route path="/diseases/pityriasis-lichenoides-et-varioliformis-acuta-pleva" element={
    <Suspense fallback={<div>Loading Pityriasis Lichenoides et Varioliformis Acuta (PLEVA) / Mucha-Habermann disease...</div>}>
      <PityriasisLichenoidesEtVarioliformisAcutaPleva />
    </Suspense>
  } />,
  <Route path="/diseases/poems-syndrome" element={
    <Suspense fallback={<div>Loading POEMS syndrome...</div>}>
      <PoemsSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/polyarteritis-nodosa" element={
    <Suspense fallback={<div>Loading Polyarteritis nodosa...</div>}>
      <PolyarteritisNodosa />
    </Suspense>
  } />,
  <Route path="/diseases/polymyalgia-rheumatica" element={
    <Suspense fallback={<div>Loading Polymyalgia rheumatica...</div>}>
      <PolymyalgiaRheumatica />
    </Suspense>
  } />,
  <Route path="/diseases/polymyositis" element={
    <Suspense fallback={<div>Loading Polymyositis...</div>}>
      <Polymyositis />
    </Suspense>
  } />,
  <Route path="/diseases/postural-orthostatic-tachycardia-syndrome" element={
    <Suspense fallback={<div>Loading Postural orthostatic tachycardia syndrome...</div>}>
      <PosturalOrthostaticTachycardiaSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/primary-biliary-cirrhosis" element={
    <Suspense fallback={<div>Loading Primary biliary cirrhosis...</div>}>
      <PrimaryBiliaryCirrhosis />
    </Suspense>
  } />,
  <Route path="/diseases/primary-sclerosing-cholangitis" element={
    <Suspense fallback={<div>Loading Primary sclerosing cholangitis...</div>}>
      <PrimarySclerosingCholangitis />
    </Suspense>
  } />,
  <Route path="/diseases/psoriasis" element={
    <Suspense fallback={<div>Loading Psoriasis...</div>}>
      <Psoriasis />
    </Suspense>
  } />,
  <Route path="/diseases/psoriatic-arthritis" element={
    <Suspense fallback={<div>Loading Psoriatic arthritis...</div>}>
      <PsoriaticArthritis />
    </Suspense>
  } />,
  <Route path="/diseases/pure-red-cell-aplasia" element={
    <Suspense fallback={<div>Loading Pure red cell aplasia...</div>}>
      <PureRedCellAplasia />
    </Suspense>
  } />,
  <Route path="/diseases/pyoderma-gangrenosum" element={
    <Suspense fallback={<div>Loading Pyoderma gangrenosum...</div>}>
      <PyodermaGangrenosum />
    </Suspense>
  } />,
  <Route path="/diseases/raynauds-syndrome" element={
    <Suspense fallback={<div>Loading Raynaud’s syndrome...</div>}>
      <RaynaudsSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/reactive-arthritis" element={
    <Suspense fallback={<div>Loading Reactive arthritis...</div>}>
      <ReactiveArthritis />
    </Suspense>
  } />,
  <Route path="/diseases/relapsing-polychondritis" element={
    <Suspense fallback={<div>Loading Relapsing polychondritis...</div>}>
      <RelapsingPolychondritis />
    </Suspense>
  } />,
  <Route path="/diseases/rheumatic-fever" element={
    <Suspense fallback={<div>Loading Rheumatic fever...</div>}>
      <RheumaticFever />
    </Suspense>
  } />,
  <Route path="/diseases/rheumatoid-arthritis" element={
    <Suspense fallback={<div>Loading Rheumatoid arthritis...</div>}>
      <RheumatoidArthritis />
    </Suspense>
  } />,
  <Route path="/diseases/sarcoidosis" element={
    <Suspense fallback={<div>Loading Sarcoidosis...</div>}>
      <Sarcoidosis />
    </Suspense>
  } />,
  <Route path="/diseases/schmidt-syndrome" element={
    <Suspense fallback={<div>Loading Schmidt syndrome...</div>}>
      <SchmidtSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/scleritis" element={
    <Suspense fallback={<div>Loading Scleritis...</div>}>
      <Scleritis />
    </Suspense>
  } />,
  <Route path="/diseases/scleroderma" element={
    <Suspense fallback={<div>Loading Scleroderma...</div>}>
      <Scleroderma />
    </Suspense>
  } />,
  <Route path="/diseases/sjogren-syndrome" element={
    <Suspense fallback={<div>Loading Sjögren’s syndrome...</div>}>
      <SjogrenSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/small-fiber-sensory-neuropathy" element={
    <Suspense fallback={<div>Loading Small fiber sensory neuropathy...</div>}>
      <SmallFiberSensoryNeuropathy />
    </Suspense>
  } />,
  <Route path="/diseases/sydenhams-chorea" element={
    <Suspense fallback={<div>Loading Sydenham’s chorea...</div>}>
      <SydenhamsChorea />
    </Suspense>
  } />,
  <Route path="/diseases/systemic-lupus-erythematosus" element={
    <Suspense fallback={<div>Loading Systemic lupus erythematosus...</div>}>
      <SystemicLupusErythematosus />
    </Suspense>
  } />,
  <Route path="/diseases/takayasu-arteritis" element={
    <Suspense fallback={<div>Loading Takayasu arteritis...</div>}>
      <TakayasuArteritis />
    </Suspense>
  } />,
  <Route path="/diseases/testicular-autoimmunity" element={
    <Suspense fallback={<div>Loading Testicular autoimmunity / autoimmune orchitis...</div>}>
      <TesticularAutoimmunity />
    </Suspense>
  } />,
  <Route path="/diseases/thyroid-eye-disease-graves-ophthalmopathy-thyroid-associated-orbitopathy" element={
    <Suspense fallback={<div>Loading Thyroid eye disease / Graves’ ophthalmopathy / thyroid-associated orbitopathy...</div>}>
      <ThyroidEyeDiseaseGravesOphthalmopathyThyroidAssociatedOrbitopathy />
    </Suspense>
  } />,
  <Route path="/diseases/type-1-diabetes-insulin-dependent-diabetes" element={
    <Suspense fallback={<div>Loading Type 1 diabetes / insulin-dependent diabetes...</div>}>
      <Type1DiabetesInsulinDependentDiabetes />
    </Suspense>
  } />,
  <Route path="/diseases/ulcerative-colitis" element={
    <Suspense fallback={<div>Loading Ulcerative colitis...</div>}>
      <UlcerativeColitis />
    </Suspense>
  } />,
  <Route path="/diseases/undifferentiated-connective-tissue-disease" element={
    <Suspense fallback={<div>Loading Undifferentiated connective tissue disease...</div>}>
      <UndifferentiatedConnectiveTissueDisease />
    </Suspense>
  } />,
  <Route path="/diseases/vitiligo" element={
    <Suspense fallback={<div>Loading Vitiligo...</div>}>
      <Vitiligo />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-hypoparathyroidism" element={
    <Suspense fallback={<div>Loading Autoimmune hypoparathyroidism...</div>}>
      <AutoimmuneHypoparathyroidism />
    </Suspense>
  } />,
  <Route path="/diseases/adrenal-insufficiency" element={
    <Suspense fallback={<div>Loading Adrenal Insufficiency...</div>}>
      <AdrenalInsufficiency />
    </Suspense>
  } />,
  <Route path="/diseases/allergy-asthma" element={
    <Suspense fallback={<div>Loading Allergy / Asthma...</div>}>
      <AllergyAsthma />
    </Suspense>
  } />,
  <Route path="/diseases/arthritis" element={
    <Suspense fallback={<div>Loading Arthritis...</div>}>
      <Arthritis />
    </Suspense>
  } />,
  <Route path="/diseases/autoimmune-disorders" element={
    <Suspense fallback={<div>Loading Autoimmune Disorders...</div>}>
      <AutoimmuneDisorders />
    </Suspense>
  } />,
  <Route path="/diseases/cancer" element={
    <Suspense fallback={<div>Loading Cancer...</div>}>
      <Cancer />
    </Suspense>
  } />,
  <Route path="/diseases/celiac-disease" element={
    <Suspense fallback={<div>Loading Celiac Disease...</div>}>
      <CeliacDisease />
    </Suspense>
  } />,
  <Route path="/diseases/constipation-diarrhea" element={
    <Suspense fallback={<div>Loading Constipation/Diarrhea...</div>}>
      <ConstipationDiarrhea />
    </Suspense>
  } />,
  <Route path="/diseases/chronic-fatigue" element={
    <Suspense fallback={<div>Loading Chronic Fatigue...</div>}>
      <ChronicFatigue />
    </Suspense>
  } />,
  <Route path="/diseases/chronic-pain-and-fibromyalgia" element={
    <Suspense fallback={<div>Loading Chronic Pain and Fibromyalgia...</div>}>
      <ChronicPainAndFibromyalgia />
    </Suspense>
  } />,
  <Route path="/diseases/crohn-s-disease" element={
    <Suspense fallback={<div>Loading Crohn's Disease...</div>}>
      <CrohnSDisease />
    </Suspense>
  } />,
  <Route path="/diseases/diabetes" element={
    <Suspense fallback={<div>Loading Diabetes...</div>}>
      <Diabetes />
    </Suspense>
  } />,
  <Route path="/diseases/eczema-dermatitis" element={
    <Suspense fallback={<div>Loading Eczema (Dermatitis)...</div>}>
      <EczemaDermatitis />
    </Suspense>
  } />,
  <Route path="/diseases/endometriosis" element={
    <Suspense fallback={<div>Loading Endometriosis...</div>}>
      <Endometriosis />
    </Suspense>
  } />,
  <Route path="/diseases/environmental-toxins" element={
    <Suspense fallback={<div>Loading Environmental Toxins...</div>}>
      <EnvironmentalToxins />
    </Suspense>
  } />,
  <Route path="/diseases/gerd-acid-reflux" element={
    <Suspense fallback={<div>Loading GERD (Acid Reflux)...</div>}>
      <GerdAcidReflux />
    </Suspense>
  } />,
  <Route path="/diseases/heart-disease-and-stroke" element={
    <Suspense fallback={<div>Loading Heart Disease and Stroke...</div>}>
      <HeartDiseaseAndStroke />
    </Suspense>
  } />,
  <Route path="/diseases/high-blood-pressure" element={
    <Suspense fallback={<div>Loading High Blood Pressure...</div>}>
      <HighBloodPressure />
    </Suspense>
  } />,
  <Route path="/diseases/high-cholesterol" element={
    <Suspense fallback={<div>Loading High Cholesterol...</div>}>
      <HighCholesterol />
    </Suspense>
  } />,
  <Route path="/diseases/infertility" element={
    <Suspense fallback={<div>Loading Infertility...</div>}>
      <Infertility />
    </Suspense>
  } />,
  <Route path="/diseases/irregular-painful-menses" element={
    <Suspense fallback={<div>Loading Irregular/Painful Menses...</div>}>
      <IrregularPainfulMenses />
    </Suspense>
  } />,
  <Route path="/diseases/interstitial-cystitis-recurrent-uti-s" element={
    <Suspense fallback={<div>Loading Interstitial Cystitis/ Recurrent UTI's...</div>}>
      <InterstitialCystitisRecurrentUtiS />
    </Suspense>
  } />,
  <Route path="/diseases/irritable-bowel-syndrome-ibs" element={
    <Suspense fallback={<div>Loading Irritable Bowel Syndrome (IBS)...</div>}>
      <IrritableBowelSyndromeIbs />
    </Suspense>
  } />,
  <Route path="/diseases/menopause" element={
    <Suspense fallback={<div>Loading Menopause...</div>}>
      <Menopause />
    </Suspense>
  } />,
  <Route path="/diseases/metabolic-syndrome" element={
    <Suspense fallback={<div>Loading Metabolic Syndrome...</div>}>
      <MetabolicSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/migraines-headaches" element={
    <Suspense fallback={<div>Loading Migraines/Headaches...</div>}>
      <MigrainesHeadaches />
    </Suspense>
  } />,
  <Route path="/diseases/neurodegeneration" element={
    <Suspense fallback={<div>Loading Neurodegeneration...</div>}>
      <Neurodegeneration />
    </Suspense>
  } />,
  <Route path="/diseases/obesity" element={
    <Suspense fallback={<div>Loading Obesity...</div>}>
      <Obesity />
    </Suspense>
  } />,
  <Route path="/diseases/oncology-support" element={
    <Suspense fallback={<div>Loading Oncology Support...</div>}>
      <OncologySupport />
    </Suspense>
  } />,
  <Route path="/diseases/osteoporosis" element={
    <Suspense fallback={<div>Loading Osteoporosis...</div>}>
      <Osteoporosis />
    </Suspense>
  } />,
  <Route path="/diseases/pcos-polycystic-ovarian-syndrome" element={
    <Suspense fallback={<div>Loading PCOS (Polycystic Ovarian Syndrome)...</div>}>
      <PcosPolycysticOvarianSyndrome />
    </Suspense>
  } />,
  <Route path="/diseases/skin-diseases" element={
    <Suspense fallback={<div>Loading Skin Diseases...</div>}>
      <SkinDiseases />
    </Suspense>
  } />,
  <Route path="/diseases/sleep-problems" element={
    <Suspense fallback={<div>Loading Sleep Problems...</div>}>
      <SleepProblems />
    </Suspense>
  } />,
  <Route path="/diseases/thyroid-disorders-hashimoto-s" element={
    <Suspense fallback={<div>Loading Thyroid Disorders (Hashimoto's)...</div>}>
      <ThyroidDisordersHashimotoS />
    </Suspense>
  } />
];

export default diseaseRoutes;
