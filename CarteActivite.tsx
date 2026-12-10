
import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";
import type { Activite } from "../data/activites";

type Props = {
  activite: Activite;
};

export default function CarteActivite({ activite }: Props) {
  const complete = activite.placesRestantes === 0;

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/activites/${activite.id}`)}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{activite.titre}</Text>

        <View style={[
          styles.badge,
          { backgroundColor: complete ? "#FEE2E2" : "#DCFCE7" }
        ]}>
          <Text style={[
            styles.status,
            { color: complete ? "#DC2626" : "#15803D" }
          ]}>
            {complete ? "Complet" : "Disponible"}
          </Text>
        </View>
      </View>

      <Text style={styles.category}>
        Catégorie : {activite.categorie}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.places}>
          Places restantes : {activite.placesRestantes}
        </Text>

        <Text style={styles.details}>Voir détails →</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    marginBottom: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#003796",
    flexShrink: 1,
  },
  badge: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  status: {
    fontSize: 12,
    fontWeight: "bold",
  },
  category: {
    marginTop: 12,
    color: "#6B7280",
    fontSize: 14,
  },
  footer: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 6,
  },
  places: {
    color: "#374151",
    fontSize: 14,
  },
  details: {
    color: "#003796",
    fontWeight: "bold",
    fontSize: 14,
  },
});
