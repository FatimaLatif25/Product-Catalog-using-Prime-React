import React from "react";
import { Card } from "primereact/card";
import { Image } from "primereact/image";

function ProductCard({ title, subTitle, content, image, price }) {
  const header = (
    <img alt={title} src={image} className="w-full h-full object-cover rounded-md" />
  );

  const footer = <span className="font-bold text-lg ">{price}</span>;

  return (
    <>
      <div className="p-4">
        <Card
          header={header}
          title={title}
          subTitle={subTitle}
          pt={{
            root: {
              className:
                "bg-white border border-gray-200 rounded-md shadow-lg p-4 h-full",
            },
            header: { className: "p-2" },
            title: {className: "text-md mt-2"}
          }}
          footer={footer}
        >
          {content}
        </Card>
      </div>
    </>
  );
}

export default ProductCard;
