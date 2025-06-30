import React, { useEffect, useState } from "react";
import Fuse from "fuse.js";
import { Navbar } from "../../components/Navbar/Navbar";
import { Footer } from "../../components/Footer/Footer";
import "./DiseaseList.css";

interface Disease {
  name: string;
  description?: string;
  slug: string;
}

const DiseaseList = (): React.JSX.Element => {
  const [searchTerm, setSearchTerm] = useState("");
  const [diseases, setDiseases] = useState<Disease[]>([]);
  const [filteredDiseases, setFilteredDiseases] = useState<Disease[]>([]);

  useEffect(() => {
    fetch("/all_diseases.json")
      .then((res) => res.json())
      .then((data) => {
        setDiseases(data);
        setFilteredDiseases(data);
      });
  }, []);

  useEffect(() => {
    if (!searchTerm) {
      setFilteredDiseases(diseases);
    } else {
      const fuse = new Fuse(diseases, {
        keys: ["name", "description"],
        threshold: 0.3,
      });
      const results = fuse.search(searchTerm).map((r) => r.item);
      setFilteredDiseases(results);
    }
  }, [searchTerm, diseases]);

  // Group alphabetically
  const grouped = filteredDiseases.reduce(
    (acc: { [key: string]: Disease[] }, disease) => {
      const letter = disease.name[0].toUpperCase();
      if (!acc[letter]) acc[letter] = [];
      acc[letter].push(disease);
      return acc;
    },
    {}
  );

  // Sort each group alphabetically by name
  Object.keys(grouped).forEach((letter) => {
    grouped[letter].sort((a, b) => a.name.localeCompare(b.name));
  });

  return (
    <div className="disease-list-page">
      <Navbar />
      <div className="disease-hero">
        <h1 className="hero-heading">
          Get Diagnosed and Address All Autoimmune Disorders — Without Compromise
        </h1>
      </div>      
    <main className="disease-list-container">
      {/* <h1 className="disease-title">Autoimmune Disorders and Complex Chronic Conditions</h1> */}
        <input
          type="text"
          className="disease-search"
          placeholder="Search diseases..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="disease-groups">
          {Object.entries(grouped).map(([letter, list]) => (
            <div key={letter} className="disease-group">
              <h2>{letter}</h2>
              <ul className="disease-list">
              {list.map((disease) => (
                <li key={disease.slug} className="disease-item">
                  <a
                    href={`/diseases/${disease.slug}`}
                    className="disease-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="disease-card">
                      <img
                        src={`/img/diseases/${disease.slug}.jpg`}
                        alt={disease.name}
                        className="disease-image"
                        onError={(e) =>
                          ((e.target as HTMLImageElement).style.display = "none")
                        }
                      />
                      <span className="disease-name">{disease.name}</span>
                    </div>
                  </a>
                </li>
              ))}

              </ul>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DiseaseList;