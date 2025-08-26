export interface BaseItem {
  readonly id: string;
}

export interface LinkItem extends BaseItem {
  readonly label: string;
  readonly href: string;
}

export interface ImageItem extends BaseItem {
  readonly image: string;
  readonly alt: string;
}
