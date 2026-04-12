"use client";

import { useState } from 'react';

export default function Wizard() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ 
    category: '', 
    details: '', 
    location: '',
    license_plate: '',
    car_brand: '',
    car_model: ''
  });
  
  const [mechanicsFound, setMechanicsFound] = useState<any[]>([]);
  
  // Nouveaux états locaux pour l'étape Véhicule
  const [carInputMode, setCarInputMode] = useState('plate'); // 'plate' or 'manual'
  const [plateError, setPlateError] = useState('');

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);
  const resetForm = () => {
    setStep(1);
    setFormData({ category: '', details: '', location: '', license_plate: '', car_brand: '', car_model: '' });
  };

  const selectCategory = (cat: string) => {
    setFormData({ ...formData, category: cat });
    nextStep();
  };

  // VÉRIFICATION DE LA PLAQUE SIV (Appel B2B Simulé vers notre Backend)
  const lookupPlate = async () => {
    setPlateError('');
    try {
      const res = await fetch(`https://doctocars-backend-1.onrender.com/api/cars/lookup?plate=${formData.license_plate}`);
      if (res.ok) {
        const car = await res.json();
        // Le SIV a répondu ! On enregistre la marque et le modèle
        setFormData({ ...formData, car_brand: car.brand, car_model: car.model });
        nextStep(); // Et on passe direct à l'étape suivante, effet "Whaou"
      } else {
        setPlateError("Plaque introuvable. Veuillez utiliser la saisie manuelle.");
      }
    } catch {
      setPlateError("Erreur réseau avec le serveur SIV.");
    }
  };

  const submitForm = async () => {
    nextStep(); 
    
    try {
      const response = await fetch("https://doctocars-backend-1.onrender.com/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        const mechanicsResponse = await fetch(`https://doctocars-backend-1.onrender.com/api/mechanics?location=${formData.location}`);
        const mechanics = await mechanicsResponse.json();
        setMechanicsFound(mechanics);
        setStep(6); 
      } else {
        setStep(7); 
      }
    } catch (err) {
      setStep(7); 
    }
  }

  const maxSteps = 6;

  return (
    <div className="wizard-container">
      <div className="progress-bar">
        <div className="progress" style={{ width: `${Math.min((step / maxSteps) * 100, 100)}%` }}></div>
      </div>
      
      {/* 1. CATÉGORIE */}
      {step === 1 && (
        <div className="step-content fade-in">
          <h2>De quoi avez-vous besoin ?</h2>
          <p>Sélectionnez la catégorie de votre panne ou entretien.</p>
          <div className="options-grid">
            {['Entretien / Révision', 'Pneus', 'Dépannage / Remorquage', 'Carrosserie', 'Diagnostic', 'Autre'].map(c => (
              <button key={c} className="option-card" onClick={() => selectCategory(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 2. NOUVEAU : VÉHICULE (PHASE 5) */}
      {step === 2 && (
        <div className="step-content fade-in">
          <h2>Quel est votre véhicule ?</h2>
          <p>Aidez le garagiste en identifiant votre voiture.</p>
          
          <div style={{display: 'flex', gap: '2rem', marginBottom: '1.5rem'}}>
            <label style={{cursor: 'pointer'}}>
              <input type="radio" checked={carInputMode === 'plate'} onChange={() => setCarInputMode('plate')} /> Recherche par Plaque
            </label>
            <label style={{cursor: 'pointer'}}>
              <input type="radio" checked={carInputMode === 'manual'} onChange={() => setCarInputMode('manual')} /> Saisie Manuelle
            </label>
          </div>

          {carInputMode === 'plate' ? (
            <div>
              <input 
                type="text" className="input-text" placeholder="Saisissez votre plaque SIV (Ex: AB-123-CD)"
                value={formData.license_plate} onChange={e => setFormData({ ...formData, license_plate: e.target.value })}
              />
              {plateError && <p style={{color: 'red', margin: '-1rem 0 1rem 0', fontWeight: 'bold'}}>{plateError}</p>}
              <div className="button-group">
                <button className="secondary-btn" onClick={prevStep}>Retour</button>
                <button className="primary-btn" onClick={lookupPlate} disabled={!formData.license_plate}>Vérifier la plaque</button>
              </div>
            </div>
          ) : (
            <div>
              <input 
                type="text" className="input-text" placeholder="Marque (ex: Peugeot)" style={{marginBottom: '10px'}}
                value={formData.car_brand} onChange={e => setFormData({ ...formData, car_brand: e.target.value })}
              />
              <input 
                type="text" className="input-text" placeholder="Modèle (ex: 208)"
                value={formData.car_model} onChange={e => setFormData({ ...formData, car_model: e.target.value })}
              />
              <div className="button-group">
                <button className="secondary-btn" onClick={prevStep}>Retour</button>
                <button className="primary-btn" onClick={nextStep} disabled={!formData.car_brand || !formData.car_model}>Continuer</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. DÉTAILS */}
      {step === 3 && (
        <div className="step-content fade-in">
          <h2>Détaillez le problème</h2>
          <p style={{background: '#f1f5f9', padding: '15px', borderRadius: '8px', borderLeft: '4px solid var(--primary-color)'}}>
            🚗 Véhicule identifié : <strong>{formData.car_brand} {formData.car_model}</strong><br/>
            🛠️ Besoin : <strong>{formData.category}</strong>
          </p>
          <textarea 
            className="input-textarea"
            placeholder="Ex: Ma voiture fait un bruit métallique à l'avant gauche..."
            value={formData.details}
            onChange={e => setFormData({ ...formData, details: e.target.value })}
          />
          <div className="button-group">
            <button className="secondary-btn" onClick={prevStep}>Retour</button>
            <button className="primary-btn" onClick={nextStep} disabled={!formData.details}>Continuer</button>
          </div>
        </div>
      )}

      {/* 4. LOCALISATION */}
      {step === 4 && (
        <div className="step-content fade-in">
          <h2>Où se trouve votre véhicule ?</h2>
          <input 
            type="text" 
            className="input-text"
            placeholder="(ex: 75011, Lyon...)"
            value={formData.location}
            onChange={e => setFormData({ ...formData, location: e.target.value })}
          />
          <div className="button-group">
            <button className="secondary-btn" onClick={prevStep}>Retour</button>
            <button className="primary-btn" onClick={submitForm} disabled={!formData.location}>Rechercher un pro</button>
          </div>
        </div>
      )}

      {/* 5. CHARGEMENT */}
      {step === 5 && (
        <div className="step-content fade-in text-center">
          <h2>Recherche en cours...</h2>
          <div className="loader"></div>
        </div>
      )}

      {/* 6. SUCCÈS */}
      {step === 6 && (
        <div className="step-content fade-in text-center">
          <h2>🎉 Demande Validée !</h2>
          <p style={{color: '#059669', fontWeight: 'bold'}}>Votre véhicule {formData.car_brand} est pris en charge.</p>
          <div className="options-grid" style={{ marginTop: '2rem' }}>
            {mechanicsFound.map(mech => (
              <div key={mech.id} className="option-card" style={{ cursor: 'default', borderColor: '#38bdf8', backgroundColor: '#f0f9ff' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#0284c7' }}>{mech.name}</h3>
                <span style={{ fontSize: '1.2rem' }}>⭐ {mech.rating}/5</span>
              </div>
            ))}
          </div>
          <div className="button-group" style={{ justifyContent: 'center', marginTop: '2rem' }}>
            <button className="primary-btn" onClick={resetForm}>Effectuer une nouvelle simulation</button>
          </div>
        </div>
      )}

      {/* 7. ERREUR */}
      {step === 7 && (
        <div className="step-content fade-in text-center">
          <h2>Oups ! Problème de réseau</h2>
          <div className="button-group" style={{ justifyContent: 'center', marginTop: '2rem' }}>
            <button className="secondary-btn" onClick={() => setStep(4)}>Réessayer d'envoyer</button>
          </div>
        </div>
      )}
    </div>
  )
}
