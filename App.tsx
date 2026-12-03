  
/* les import les les composant de react native*/
import { useState } from "react";
import {FlatList,View,Text, TextInput,Pressable, StyleSheet,} from "react-native";

/* la Définition de  la forme d'une tâche et les props de la carte ces Forme sont : identifiant unique, titre et état (terminée ou non)*/
type Tache = { id: number; titre: string; faite: boolean;};
type CarteTacheProps = {tache: Tache; onChanger: (id: number) => void; onSupprimer: (id: number) => void; };
/*function CarteTache({tache, onChanger,onSupprimer}: CarteTacheProps) {
 return (
  <View style={styles.carte}> <Text>{tache.titre}</Text>
      <Text> {tache.faite ? "Terminée" : "À faire"} </Text>
      <Pressable onPress={() => onChanger(tache.id)}> <Text>Changer</Text> </Pressable>
      <Pressable onPress={() => onSupprimer(tache.id)}> <Text>Supprimer</Text> </Pressable>
     </View>); }*/
     /*Props reçues par CarteTache : la tâche et deux fonctions (changer le statut, supprimer)*/
     function CarteTache({tache, onChanger,onSupprimer}: CarteTacheProps) {
 return (
  /*Affiche une seule tâche sous forme de carte */
     <View style={styles.carte}>
      /*le titre de la tache */
 <Text style={styles.titreCarte}>{tache.titre}</Text>
     /* le statut de la tache */
 <Text style={tache.faite ? styles.terminee : styles.attente}>
 {tache.faite ? "Terminée" : "À faire"}
 </Text>
 {/* Boutons d'action : ils appellent les fonctions de App avec l'id de la tâche */}
 <View style={styles.actions}>
 <Pressable

 accessibilityRole="button"
 accessibilityLabel={"Changer le statut : ${tache.titre}"}
onPress={() => onChanger(tache.id)}
 style={styles.boutonClair} > <Text style={styles.texteClair}>Changer</Text>
 </Pressable>
<Pressable
 accessibilityRole="button"
 accessibilityLabel={"Supprimer : ${tache.titre}"}
onPress={() => onSupprimer(tache.id)}
 style={styles.boutonClair}> <Text style={styles.texteClair}>Supprimer</Text> </Pressable> </View>
 </View> ); }
export default function App() {
 /* Texte taper par l'utilisateur dans le champ de saisie*/
  const [saisie, setSaisie] = useState("");
  /* le message d'erreur ou de confirmation*/
  const [message, setMessage] = useState("");
 /* Liste des tâches tâches au départ*/
  const [taches, setTaches] = useState<Tache[]>([
    { id: 1, titre: "Lire le cours", faite: false },
    { id: 2, titre: "Installer Expo", faite: true },
  ]);
  /*l'Ajoute une nouvelle tache */
  function ajouterTache() {
    const titre = saisie.trim();
/*trim() supprime les espaces au début et à la fin*/
    if (titre.length === 0) {
      /*Si le champ est vide : message d'erreur et arrêt de la fonction */
      setMessage("Saisissez une tâche avant de l'ajouter.");
      return;
    }
  setTaches((avant) => {
    /*Nouvel id = plus grand id  + 1 */
      const id = avant.reduce((max, t) => Math.max(max, t.id), 0) + 1;
      /* la creation d'un nouveau tableau avec l'ancienne liste + la nouvelle tâche */
      return [...avant, { id, titre, faite: false }]; });

     setSaisie("");
    setMessage("Tâche ajoutée."); }

 function changer(id: number) {
    setTaches((avant) =>avant.map((t) =>t.id === id ? { ...t, faite: !t.faite } : t));
       setMessage("Statut mis à jour.");
   }
/* supprimer une tache avac leur id */
  function supprimer(id: number) {
    setTaches((avant) =>
      avant.filter((t) => t.id !== id) );
         setMessage("Tâche supprimée.");}
         /*Nombre de tâches non terminees */
  const restantes = taches.filter((t) => !t.faite).length;

  return ( <View style={styles.page}>
<FlatList
/*Données à afficher*/
 data={taches}  
 /*Clé unique pour chaque élément de la liste*/
 keyExtractor={(item) => String(item.id)}
 renderItem={({ item }) => (
 <CarteTache
 tache={item}
 onChanger={changer}
 onSupprimer={supprimer}
 />
 )}
 ListHeaderComponent={
 <View style={styles.entete}>
 <Text style={styles.titre}>CampusTasks+</Text>
 <Text style={styles.sousTitre}>Mes tâches universitaires</Text>
 <TextInput
 accessibilityLabel="Titre de la tâche"
 placeholder="Ex. : Réviser JSX"
 value={saisie}
 onChangeText={setSaisie}
style={styles.champ} />
<Pressable
 accessibilityRole="button"
 onPress={ajouterTache}
 style={styles.bouton}
 >
 <Text style={styles.texteBouton}>Ajouter la tâche</Text> </Pressable>
 {message.length > 0 && (
 <Text style={styles.message}>{message}</Text>
 )}
 <Text style={styles.compteur}>
 Tâches restantes : {restantes} / {taches.length}
 </Text> </View>}
ListEmptyComponent={ <Text style={styles.vide}>Aucune tâche pour le moment.</Text> }
 contentContainerStyle={styles.contenu}
 keyboardShouldPersistTaps="handled" /> </View> ); }
 const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: "#F2F7FD", paddingTop: 45 },
  contenu: { paddingHorizontal: 18, paddingBottom: 32 },
  entete: { marginBottom: 14 },
  titre: { fontSize: 27, fontWeight: "700", color: "#00235C" },
  sousTitre: { fontSize: 15, color: "#566278", marginBottom: 16 },
 champ: {borderWidth: 1, borderColor: "#B8CEE8", borderRadius: 9,
 backgroundColor: "white", paddingHorizontal: 13, paddingVertical: 12, fontSize: 16, color: "#00235C", marginBottom: 10, },
 bouton: { backgroundColor: "#003796", borderRadius: 9, paddingVertical: 12, alignItems: "center" },
 texteBouton: { color: "white", fontSize: 16, fontWeight: "700" },
 message: { color: "#8C4D00", marginTop: 8, fontSize: 13 },
 compteur: { color: "#00235C", fontWeight: 700, marginTop: 15, fontSize: 15 },
 carte: { backgroundColor: "white", borderRadius: 11, padding: 14, marginBottom: 11, borderWidth: 1, borderColor: "#DAE6F5" },
 titreCarte: { fontSize: 17, color: "#00235C",
 fontWeight: "700", marginBottom: 4 },
terminee: { color: "#167049", marginBottom: 9 },
attente: { color: "#995B19", marginBottom: 9 },
 actions: { flexDirection: "row", flexWrap: "wrap" },
 boutonClair: { backgroundColor: "#E7F0FF", borderRadius: 7,
 paddingHorizontal: 11, paddingVertical: 8, marginRight: 9,
 marginBottom: 2 },texteClair: { color: "#003796", fontWeight: "600"},
vide: { textAlign: "center", color: "#566278", marginTop: 25 }, });