import { CollectionsType } from "../../type";
import CollectionCard from "./CollectionCard";

const collections: CollectionsType = [
  {
    id: 1,
    title: "Pants Collection",
    subtitle: "K1 FASHION",
    image: "/pics/PantsCollection.jpg",
    slug: "pantsCol",
  },
  {
    id: 2,
    title: "Shirt Collection",
    subtitle: "K1 FASHION",
    image: "/pics/ShirtCollection.jpg",
    slug: "shirtCol",
  },
  {
    id: 3,
    title: "Jacket Collection",
    subtitle: "THE ORIGINALS",
    image: "/pics/JacketCollection.jpg",
    slug: "jacketCol",
  },
];
const Collections = () => {
  return (
    <section className="my-20">

      <h2 className="mb-12 text-center text-5xl font-bold">
        New Arrivals
      </h2>

      <div className="grid gap-6 md:grid-cols-3">

        {collections.map((collection) => (
          <CollectionCard
            key={collection.id}
            collection={collection}
          />
        ))}

      </div>

    </section>
  );
};

export default Collections;