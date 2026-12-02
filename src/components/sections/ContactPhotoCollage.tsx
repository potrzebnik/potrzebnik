import Image from 'next/image';
import type { CSSProperties } from 'react';

type Rectangle = readonly [x: number, y: number, width: number, height: number];
type Crop = readonly [width: number, height: number, x: number, y: number];

interface PhotoSlot {
  src: string;
  rectangle: Rectangle;
  sizes: string;
  crop?: Crop;
  mirrored?: boolean;
  imageClassName?: string;
}

const familyPhoto = {
  src: '/family-embrace.png',
  imageClassName: 'object-[center_54%]',
};

const desktopPhotos: PhotoSlot[] = [
  {
    src: '/volunteers-aid.png',
    rectangle: [0, 53, 588, 264],
    crop: [0.944, 0.632, 0.079, 0.13],
    mirrored: true,
    sizes: '(min-width: 1745px) 623px, 35.7vw',
  },
  {
    ...familyPhoto,
    rectangle: [22, 334, 378, 124],
    mirrored: true,
    sizes: '(min-width: 1745px) 378px, 21.7vw',
  },
  {
    src: '/senior-hands.png',
    rectangle: [418, 334, 549, 124],
    crop: [0.9, 0.361, 0.043, 0.186],
    mirrored: true,
    sizes: '(min-width: 1745px) 610px, 35vw',
  },
  {
    src: '/child-gift.jpg',
    rectangle: [604, 165, 363, 152],
    crop: [0.731, 0.205, 0.024, 0.358],
    sizes: '(min-width: 1745px) 497px, 28.5vw',
  },
  {
    src: '/child-gift.jpg',
    rectangle: [967, 0, 438.15, 157.336],
    crop: [0.883, 0.212, 0.024, 0.358],
    mirrored: true,
    sizes: '(min-width: 1745px) 497px, 28.5vw',
  },
  {
    src: '/hands-with-flower.png',
    rectangle: [985, 174, 423, 182],
    sizes: '(min-width: 1745px) 423px, 24.3vw',
  },
  {
    ...familyPhoto,
    rectangle: [985, 372, 188, 86],
    sizes: '(min-width: 1745px) 188px, 10.8vw',
  },
  {
    src: '/senior-hands.png',
    rectangle: [1189, 372, 556, 86],
    crop: [0.539, 0.148, 0.461, 0.242],
    sizes: '(min-width: 1745px) 1032px, 59.2vw',
  },
  {
    src: '/volunteers-aid.png',
    rectangle: [1422, 86, 323, 270],
    crop: [0.675, 0.841, 0.376, 0.104],
    sizes: '(min-width: 1745px) 479px, 27.5vw',
  },
];

const mobilePhotos: PhotoSlot[] = [
  {
    ...familyPhoto,
    rectangle: [0, 0, 169, 70],
    mirrored: true,
    sizes: '(min-width: 515px) 33vw, 169px',
  },
  {
    src: '/senior-hands.png',
    rectangle: [173, 0, 169, 70],
    crop: [0.497, 0.361, 0.446, 0.186],
    mirrored: true,
    sizes: '(min-width: 515px) 67vw, 341px',
  },
  {
    ...familyPhoto,
    rectangle: [346, 0, 169, 70],
    mirrored: true,
    sizes: '(min-width: 515px) 33vw, 169px',
  },
];

function Photo({
  photo,
  canvas,
}: {
  photo: PhotoSlot;
  canvas: readonly [width: number, height: number];
}) {
  const [x, y, width, height] = photo.rectangle;
  const [cropWidth, cropHeight, cropX, cropY] = photo.crop ?? [1, 1, 0, 0];
  const style = {
    '--photo-left': `${(x / canvas[0]) * 100}%`,
    '--photo-top': `${(y / canvas[1]) * 100}%`,
    '--photo-width': `${(width / canvas[0]) * 100}%`,
    '--photo-height': `${(height / canvas[1]) * 100}%`,
    '--crop-left': `${(-cropX / cropWidth) * 100}%`,
    '--crop-top': `${(-cropY / cropHeight) * 100}%`,
    '--crop-width': `${100 / cropWidth}%`,
    '--crop-height': `${100 / cropHeight}%`,
  } as CSSProperties;

  return (
    <div
      className="absolute top-(--photo-top) left-(--photo-left) h-(--photo-height) w-(--photo-width) overflow-hidden rounded-md"
      style={style}
    >
      <div
        className={`relative size-full ${photo.mirrored ? '-scale-x-100' : ''}`}
      >
        <div className="absolute top-(--crop-top) left-(--crop-left) h-(--crop-height) w-(--crop-width)">
          <Image
            src={photo.src}
            alt=""
            fill
            sizes={photo.sizes}
            className={`object-cover ${photo.imageClassName ?? ''}`}
          />
        </div>
      </div>
    </div>
  );
}

export default function ContactPhotoCollage() {
  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden"
      style={
        {
          '--collage-desktop-width': '1745px',
          '--collage-mobile-width': '515px',
        } as CSSProperties
      }
    >
      <div className="relative mx-auto hidden aspect-1745/458 w-full max-w-(--collage-desktop-width) md:block">
        {desktopPhotos.map((photo) => (
          <Photo
            key={photo.rectangle.join('-')}
            photo={photo}
            canvas={[1745, 458]}
          />
        ))}
      </div>
      {/* Fill the available width; smaller screens crop the side photos. */}
      <div className="relative left-1/2 h-17.5 w-(--collage-mobile-width) min-w-full -translate-x-1/2 md:hidden">
        {mobilePhotos.map((photo) => (
          <Photo key={photo.rectangle[0]} photo={photo} canvas={[515, 70]} />
        ))}
      </div>
    </div>
  );
}
