"use client";

import { useEffect, useState } from "react";

export default function ClientDashboard() {
  const [requests, setRequests] = useState<any[]>([]);

  useEffect(() => {
    // Dans une version de production, nous filtrerions par identifiant (ex: "?owner_id=X")
    // Pour la MVP, on récupère toutes les requêtes (en considérant qu'on est l'unique client testeur).
    fetch("https://doctocars-backend-1.onrender.com/api/requests")
      .then(res => res.json())
      .then(data => setRequests(data))
      .catch(err => console.error("Erreur serveur :", err));
  }, []);

  return (
    <div className="container" style={{flexDirection: "column", alignItems: "flex-start"}}>
      <h1 style={{fontSize: "2.5rem"}}>Espace Client</h1>
      <p style={{color: "var(--primary-color)"}}>Suivez en temps réel l'état de vos demandes et vérifiez si un professionnel vous a pris en charge.</p>
      
      <div className="options-grid" style={{width: "100%", gridTemplateColumns: "1fr"}}>
        {requests.length === 0 ? (
          <div className="option-card" style={{textAlign: "center", cursor: "default"}}>
            <p>🚗 Vous n'avez pas encore déclaré d'intervention.</p>
          </div>
        ) : (
          requests.map(req => (
            <div key={req.id} className="option-card" style={{textAlign: "left", cursor: "default", borderColor: req.status === "accepted" ? "#10b981" : "#e2e8f0"}}>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px"}}>
                <h3 style={{color: "var(--text-color)", margin: "0"}}>{req.category}</h3>
                
                {/* Badge visuel "Statut" dynamique */}
                <span style={{
                  padding: "5px 15px", 
                  borderRadius: "20px", 
                  backgroundColor: req.status === "pending" ? "#fef08a" : "#bbf7d0", 
                  color: req.status === "pending" ? "#854d0e" : "#166534",
                  fontWeight: "bold",
                  fontSize: "0.85rem"
                }}>
                  {req.status === "pending" ? "🛠️ En attente d'un Pro" : "✅ Prise en charge !"}
                </span>

              </div>
              <p style={{margin: "0 0 5px 0"}}><strong>Lieu :</strong> {req.location}</p>
              <p style={{margin: "0", fontSize: "0.95rem", color: "#64748b"}}><i>"{req.details}"</i></p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
