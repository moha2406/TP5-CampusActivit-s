
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { activites } from "../../data/activites";

export default function Index() {
  const nombreActivites = activites.length;

  const activitesCompletes = activites.filter(
    (a) => a.placesRestantes === 0
  );

  const activitesDisponibles = activites.filter(
    (a) => a.placesRestantes > 0
  );

  const totalPlaces = activites.reduce(
    (total, a) => total + a.placesRestantes,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusActivités</Text>

      <Text style={styles.subtitle}>
        Bienvenue sur votre espace universitaire
      </Text>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{nombreActivites}</Text>
          <Text style={styles.statLabel}>Activités</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {activitesCompletes.length}
          </Text>
          <Text style={styles.statLabel}>Complètes</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {activitesDisponibles.length}
          </Text>
          <Text style={styles.statLabel}>Disponibles</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalPlaces}</Text>
          <Text style={styles.statLabel}>Places restantes</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/activites")}
      >
        <Text style={styles.buttonText}>
          Toutes les activités →
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonSecondary}
        onPress={() =>
          router.push({
            pathname: "/activites",
            params: { categorie: "atelier", disponibles: "1" },
          })
        }
      >
        <Text style={styles.buttonSecondaryText}>
          Ateliers disponibles →
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FC",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#003796",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 30,
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  statCard: {
    width: "47%",
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 14,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  statNumber: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#003796",
  },
  statLabel: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 6,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#003796",
    padding: 15,
    marginTop: 25,
    borderRadius: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 15,
  },
  buttonSecondary: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginTop: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#003796",
  },
  buttonSecondaryText: {
    color: "#003796",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 15,
  },
});
