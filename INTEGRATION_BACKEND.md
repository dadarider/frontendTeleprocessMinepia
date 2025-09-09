# Intégration Frontend-Backend

## Configuration

### Backend Odoo
- **URL**: http://localhost:8006
- **Module**: `patnuc_minepia_laisser_passer_sanitaire`
- **Endpoint**: `/api/laissez_passer/create`

### Frontend React
- **Service API**: `src/services/api.ts`
- **Configuration**: `src/config/api.ts`
- **Composant principal**: `src/components/LaissezPasserForm.tsx`

## Structure des données

### Données envoyées au backend
```typescript
FormData {
  initiateur_id: string,           // ID de l'utilisateur
  type_demande: string,            // 'animaux' | 'denrees' | 'halieutique'
  certificat_sanitaire: File,      // Fichier certificat sanitaire
  declaration_denree: File,        // Fichier déclaration des animaux/denrées
  photocopie_cni: File,           // Fichier photocopie CNI
  recu_paiement: File             // Fichier reçu de paiement
}
```

### Réponse du backend
```json
{
  "success": true,
  "message": "Demande créée avec succès",
  "laissez_passer_id": 123,
  "reference": "LP001"
}
```

## Flux de données

1. **Étape 1**: Collecte des informations personnelles
2. **Étape 2**: Sélection du type de commerce
3. **Étape 3**: Upload des documents + envoi au backend
4. **Confirmation**: Affichage du numéro de référence

## Fichiers modifiés

### Nouveaux fichiers
- `src/services/api.ts` - Service de communication avec l'API
- `src/config/api.ts` - Configuration centralisée
- `src/components/LaissezPasserForm.tsx` - Formulaire principal

### Fichiers modifiés
- `src/components/FormStep3.tsx` - Gestion des fichiers et envoi API
- `src/App.tsx` - Intégration du nouveau formulaire

## Utilisation

1. Démarrer le backend Odoo sur le port 8006
2. Lancer le frontend React
3. Naviguer vers la procédure "Obtenir un laisser passer pour le commerce du bétail"
4. Remplir les 3 étapes du formulaire
5. Les données sont automatiquement envoyées au backend à l'étape 3

## Points importants

- Les fichiers sont envoyés en `multipart/form-data`
- L'`initiateur_id` est actuellement fixé à "1" (à adapter selon votre logique d'authentification)
- Le `type_demande` est mappé depuis le formulaire vers les valeurs attendues par le backend
- Gestion d'erreurs avec messages utilisateur
- Interface de chargement pendant l'envoi