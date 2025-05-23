import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const CeliacDisease = (): React.JSX.Element => {
  return (
    <div className="chronic-disease-page">
      <Navbar />
      <main className="chronic-disease-main">
        <section className="disease-hero">
          <div className="back-link">
            <a href="/conditions" className="back-to-list">
              ← Back to Disease List
            </a>
          </div>
          <h1>Celiac Disease</h1>
        </section>

        
        <section className="disease-section">
          <h2>Celiac Disease and Gluten Intolerance</h2>
          <p>Celiac disease is far more common than it was 50 years ago. This a major cause for concern since our diets and economy are centered around grain-based foods. Researchers have yet to agree on the main reason for this, but acknowledge that it’s not just because more people are getting diagnosed.</p>
<p>Celiac disease affects everyone differently and although awareness of the problem has never been greater, it can still be hard to diagnose. There are more than 200 known celiac disease symptoms which may develop as a child or later in life as an adult. Symptoms may be mild enough to ignore or attributed to another condition.  Some people with celiac disease may not show any symptoms at all. Although celiac disease generally shows up in childhood, people of all ages may develop it. Children and adults generally show different symptoms. Digestive symptoms are more common in infants and children, with only one-third of adults experiencing diarrhea.</p>
        </section>
      

        <section className="disease-section">
          <h2>Most Common Celiac Disease Symptoms Found in Children:</h2>
          <ul><li>abdominal bloating and pain</li>
<li>chronic diarrhea</li>
<li>vomiting</li>
<li>constipation</li>
<li>pale, foul-smelling, or fatty stool</li>
<li>weight loss</li>
<li>fatigue</li>
<li>irritability and behavioral issues</li>
<li>dental enamel defects of the permanent teeth</li>
<li>delayed growth and puberty</li>
<li>short stature</li>
<li>failure to thrive</li>
<li>Attention Deficit Hyperactivity Disorder (ADHD)</li></ul>
        </section>
      

        <section className="disease-section">
          <h2>Most Common Celiac Disease Symptoms Found in Adults:</h2>
          <ul><li>unexplained iron-deficiency anemia</li>
<li>fatigue</li>
<li>bone or joint pain</li>
<li>arthritis</li>
<li>osteoporosis or osteopenia (bone loss)</li>
<li>liver and biliary tract disorders (transaminitis, fatty liver, primary sclerosing cholangitis, etc.)</li>
<li>depression or anxiety</li>
<li>peripheral neuropathy (tingling, numbness or pain in the hands and feet)</li>
<li>seizures or migraines</li>
<li>missed menstrual periods</li>
<li>infertility or recurrent miscarriage</li>
<li>canker sores inside the mouth</li>
<li>dermatitis herpetiformis (a.k.a., itchy skin rash)</li></ul>
        </section>
      

        <section className="disease-section">
          <h2>How to Diagnose Celiac Disease</h2>
          <p>Whether you show symptoms or not, everyone with celiac disease will experience long-term risks and complications. That’s why it’s important that you not only go to an integrative physician and get evaluated for celiac disease/gluten sensitivity. For example, some people with celiac disease have no symptoms at all, but can be diagnosed through a blood test. For others, a blood test may come back negative, but an intestinal biopsy may show that they do in fact have celiac disease.</p>
<p>An estimated 1 in 100 Americans, or about 1% of the population, has celiac disease. Although such a small portion of the population has the disease, it is known that many cases go undiagnosed. According to the Celiac Disease Center at Columbia University Medical Center, “anyone who suffers from an unexplained, stubborn illness for several months, should consider celiac disease a possible cause and be properly screened for it.”</p>
<p>It’s important to get tested for celiac disease because the symptoms can have long-lasting effects on one’s health and well-being. Celiac disease can lead to a number of other disorders including reduced bone density, osteoporosis, infertility, neurological disorders, some cancers, and other autoimmune diseases. According to a study from the U.S. National Institutes of Health's National Library of Medicine, “Over a four-year period, people with undiagnosed celiac disease cost an average of $3,964 more than healthy individuals.</p>
        </section>
      

        <section className="disease-section">
          <h2>Who Should Be Screened for Celiac Disease?</h2>
          <p>Celiac disease can develop in a person who is at risk at any point in their life. Some people can eat gluten for decades before developing an intolerance, while others experience the autoimmune reaction much sooner. People born with a genetic predisposition for celiac disease can develop the disease based on certain environmental factors turning on the expression of these genes. Early diagnosis of celiac disease may help prevent the development or worsening of other autoimmune disorders and health complications.</p>
<p>Children older than 3 and adults experiencingsymptomsof celiac disease should be tested. First-degree relatives of people with celiac disease– parents, siblings, and children– are ten times more at risk. Whether they experience symptoms or not, first-degree relatives of people with celiac disease should be tested periodically, as they have a 1 in 10 risk of developing the disease, compared to 1 in 100 for the general population. Regardless of symptoms, anyone with an associated autoimmune disorder should also be tested periodically, including those with diabetes mellitus, thyroid or liver disease, Addison’s disease, Down syndrome, Turner syndrome, Williams syndrome, and selective immunoglobulin A (IgA) deficiency. Women who have experienced recurrent miscarriages or infertility (without a known medical cause) should be tested for celiac disease.</p>
        </section>
      

        <section className="disease-section">
          <h2>Gluten Sensitivity / Non-celiac Wheat Sensitivity</h2>
          <p>Many people claim to be sensitive to gluten, knowing that they don’t have celiac disease, but nonetheless experience symptoms when they consume wheat. People with celiac disease are unable to properly digest gluten, a protein that’s found in wheat, barley, and rye. Those with celiac disease definitely need to avoid gluten.</p>
<p>What about the rest of us who don’t have celiac disease but are still sensitive to wheat? For most of us ingesting too much wheat will damage the intestinal lining and prevent proper absorption of essential nutrients. A person may experience symptoms like abdominal pain, bloating, constipation, diarrhea, fatigue, mood irritability, brain fog, attention and memory issues.</p>
        </section>
      

        <section className="disease-section">
          <h2>How to Get Diagnosed With Celiac Disease</h2>
          <p>There are many other symptoms that could indicate the presence of celiac disease. If you are concerned about the impact of your eating habits on your health, contact an integrative medicine physician. The only true way to effectively diagnosis gluten sensitivity and celiac disease is by doing an elimination diet since blood tests can often have false negative results.  Dr. Bhandari works with patients with celiac disease to find easy and effective ways to heal the gut and ideally place the disease into remission.</p>
        </section>
      
      </main>
      <Footer />
    </div>
  );
};

export default CeliacDisease;