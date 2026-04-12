"use client";

import { useEffect, useState } from "react";

export default function GaragisteDashboard() {
  // Stockera les demandes d'intervention (ServiceRequests) provenant de la base Python
  const [requests, setRequests] = useState<any[]>([]);

  // useEffect se déclenche automatiquement au chargement de la page
  useEffect(() => {
    // On appelle notre nouvelle route GET filtrée sur "pending" (en attente)
    fetch("https://doctocars-backend-1.onrender.com/api/requests?status=pending")
      .then(res => res.json())
      .then(data => setRequests(data))
      .catch(err => console.error("Erreur serveur :", err));
  }, []);

  // Fonction appelée au clic sur "Accepter"
  const acceptRequest = async (id: number) => {
    // Pour la maquette v1, on simule que le garagiste connecté a l'ID 1
    const res = await fetch(`https://doctocars-backend-1.onrender.com/api/requests/${id}/accept?mechanic_id=1`, {
      method: "POST"
    });
    
    if (res.ok) {
      // On retire dynamiquement la demande validée de l'écran (React State)
      setRequests(requests.filter(r => r.id !== id));
      alert("✅ L'intervention a été acceptée et affectée à votre compte pro !");
    } else {
      alert("Erreur lors de l'acceptation.");
    }
  }

  return (
    <div className="container" style={{flexDirection: "column", alignItems: "flex-start"}}>
      <h1 style={{fontSize: "2.5rem"}}>Espace Pro (Garagistes)</h1>
      <p style={{color: "var(--primary-color)"}}>Retrouvez ici, en direct, les demandes des clients en attente d'intervention autour de votre secteur.</p>
      
      <div className="options-grid" style={{width: "100%", gridTemplateColumns: "1fr"}}>
        {requests.length === 0 ? (
          <div className="option-card" style={{textAlign: "center", cursor: "default"}}>
            <p>😴 Aucune demande en attente actuellement.</p>
          </div>
        ) : (
          requests.map(req => (
            <div key={req.id} className="option-card" style={{textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "default"}}>
              <div>
                <h3 style={{color: "var(--primary-color)", margin: "0 0 10px 0"}}>{req.category}</h3>
                <p style={{margin: "0 0 5px 0"}}><strong>Lieu d'intervention:</strong> {req.location}</p>
                <p style={{margin: "0 0 5px 0"}}><strong>Véhicule à réparer:</strong> {req.car_brand} {req.car_model} {req.license_plate && `(${req.license_plate})`}</p>
                <p style={{margin: "0 0 10px 0", fontSize: "0.95rem", color: "#64748b"}}>
                  📝 <i>"{req.details}"</i>
                </p>
                <small style={{color: "#94a3b8"}}>Ticket #{req.id} | Créé le {new Date(req.created_at).toLocaleString()}</small>
              </div>
              <button className="primary-btn" onClick={() => acceptRequest(req.id)} style={{backgroundColor: "#10b981"}}>
                Accepter
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
