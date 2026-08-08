import Link from "next/link";
import Image from "next/image";
import { CollectionType } from "../../type";

type Props = {
  collection: CollectionType;
};

const CollectionCard = ({ collection }: Props) => {
  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="group relative overflow-hidden rounded-2xl"
    >
      <div className="relative h-[550px]">

        <Image
          src={collection.image}
          alt={collection.title}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <div className="absolute bottom-8 left-8 text-white">

          <h2 className="mt-2 text-4xl font-bold uppercase">
            {collection.title}
          </h2>

        </div>

      </div>
    </Link>
  );
};

export default CollectionCard;