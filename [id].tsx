
import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { activites } from "../../data/activites";

export default function DetailActivite() {
  const { id } = useLocalSearchParams();
  const idActivite = Array.isArray(id) ? id[0] : id;
  const activite = activites.find((a) => a.id === idActivite);

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.titre}>Activité introuvable</Text>

        <Pressable
          style={styles.button}
          onPress={() => router.replace("/activites")}
        >
          <Text style={styles.buttonText}>Retour aux activités</Text>
        </Pressable>
      </View>
    );
  }

  const complete = activite.placesRestantes === 0;

  return (
    <ScrollView style={styles.scroll}>
      <View style={styles.container}>
        <Text style={styles.titre}>{activite.titre}</Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Informations générales</Text>

          <Text style={styles.info}>
            Catégorie : {activite.categorie}
          </Text>

          <Text style={styles.info}>
            Lieu : {activite.lieu}
          </Text>

          <Text style={styles.info}>
            Description : {activite.description}
          </Text>

          <View style={styles.separator} />

          <Text style={styles.sectionTitle}>Informations d'inscription</Text>

          <Text style={styles.info}>
            Capacité : {activite.capacite}
          </Text>

          <Text style={styles.info}>
            Inscrits : {activite.inscrits}
          </Text>

          <Text style={styles.info}>
            Places restantes : {activite.placesRestantes}
          </Text>

          <View style={[
            styles.badge,
            { backgroundColor: complete ? "#FEE2E2" : "#DCFCE7" }
          ]}>
            <Text style={[
              styles.statut,
              { color: complete ? "#DC2626" : "#15803D" }
            ]}>
              {complete ? "Complet" : "Disponible"}
            </Text>
          </View>
        </View>

        <Pressable
          style={styles.button}
          onPress={() => router.replace("/activites")}
        >
          <Text style={styles.buttonText}>Retour aux activités</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#F3F6FC",
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
  },
  titre: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#003796",
    marginTop: 20,
    marginBottom: 25,
    textAlign: "center",
  },
  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#003796",
    marginBottom: 15,
  },
  info: {
    fontSize: 15,
    color: "#374151",
    marginBottom: 14,
    lineHeight: 22,
  },
  separator: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 15,
  },
  badge: {
    alignSelf: "flex-start",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginTop: 8,
  },
  statut: {
    fontWeight: "bold",
    fontSize: 14,
  },
  button: {
    backgroundColor: "#003796",
    padding: 15,
    borderRadius: 10,
    marginTop: 25,
    width: "100%",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },
});
