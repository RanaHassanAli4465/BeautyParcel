import Checkout from "./page";

export const metadata = {
  title: "Checkout | Beauty Parcel",
  description: "Explore our luxury hair colors and beauty products.",
  openGraph: {
    title: "Beauty Parcel Products",
    description: "Best beauty products in Pakistan"
  },
};

export default function Page() {
  return <Checkout/>;
}