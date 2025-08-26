export interface Destination {
  readonly id: string;
  readonly name: string;
  readonly locations: string;
  readonly price: string;
  readonly image: string;
  readonly alt: string;
}

export interface DestinationTab {
  readonly id: string;
  readonly label: string;
  readonly destinations: Destination[];
}

const citiesInIsrael: Destination[] = [
  {
    id: 'tel-aviv',
    name: 'Tel Aviv',
    locations: '23 car rental locations',
    price: '€ 44',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/654844.jpg?k=ee9b529a42aaec9a64ef03a359acbccd609aef1c0bba7014d57041d14817719b&o=",
    alt: 'Cheap car rental in Tel Aviv'
  },
  {
    id: 'jerusalem',
    name: 'Jerusalem',
    locations: '15 car rental locations',
    price: '€ 46',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/690878.jpg?k=21908d3a1a11839c68c2fe9e7ee5fda3de1c72a4a3f0219af22231363c2a5de4&o=",
    alt: 'Cheap car rental in Jerusalem'
  },
  {
    id: 'afula',
    name: 'Afula',
    locations: '12 car rental locations',
    price: '€ 37',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/759705.jpg?k=b66d368d7b5c018f83a4bc5317e8718c5d45f4563cafe7c28b357a89823d0f67&o=",
    alt: 'Cheap car rental in Afula'
  },
  {
    id: 'ashdod',
    name: 'Ashdod',
    locations: '7 car rental locations',
    price: '€ 42',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/955059.jpg?k=83305fce0fdd0d0ba9b8f4bb1cf86b1e24a2f040a11f95fd33dd2485a440db74&o=",
    alt: 'Cheap car rental in Ashdod'
  },
  {
    id: 'beer-sheva',
    name: 'Beer Sheva',
    locations: '3 car rental locations',
    price: '€ 37',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/885695.jpg?k=4efb6fb78f9c6d11adf1af884294676e240fd51ba6b753f3b18c27f042b62f77&o=",
    alt: 'Cheap car rental in Beer Sheva'
  },
  {
    id: 'rishon-leziyyon',
    name: 'Rishon LeẔiyyon',
    locations: '4 car rental locations',
    price: '€ 36',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/649708.jpg?k=9598a627c76597153b09235bd91b4650e7fb3ae3733f13f78bd5b2edad65c550&o=",
    alt: 'Cheap car rental in Rishon LeẔiyyon'
  },
  {
    id: 'gelilot',
    name: 'Gelilot',
    locations: '4 car rental locations',
    price: '€ 45',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/138346390.jpg?k=a75ee053bda38e5b0588cd9b6ff6063b902f2d8c20c1c0b6c0c0ee51e40f1c86&o=",
    alt: 'Cheap car rental in Jlil'
  },
  {
    id: 'eilat',
    name: 'Eilat',
    locations: '7 car rental locations',
    price: '€ 44',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/654781.jpg?k=b24e83150d5627aad7db5f8d794e932888fe9b74f7ae994f303c81d804667484&o=",
    alt: 'Cheap car rental in Eilat'
  },
  {
    id: 'rechovot',
    name: 'Rechovot',
    locations: '3 car rental locations',
    price: '€ 46',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/808373.jpg?k=17f4faf7a5b00296f1bf398f8738136e6d694cd48f18860a533c4501524ba6bc&o=",
    alt: 'Cheap car rental in Rechovot'
  },
  {
    id: 'tiberias',
    name: 'Tiberias',
    locations: '4 car rental locations',
    price: '€ 43',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/654851.jpg?k=7c63f79973aa2607e153d59577923075ab2b9c39109dce9f12399b213088f1bb&o=",
    alt: 'Cheap car rental in Tiberias'
  },
  {
    id: 'beit-shemesh',
    name: 'Beit Shemesh',
    locations: '2 car rental locations',
    price: '€ 57',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/138346390.jpg?k=a75ee053bda38e5b0588cd9b6ff6063b902f2d8c20c1c0b6c0c0ee51e40f1c86&o=",
    alt: 'Cheap car rental in Beit Shemesh'
  },
  {
    id: 'nahariyya',
    name: 'Nahariyya',
    locations: '2 car rental locations',
    price: '€ 50',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/933968.jpg?k=984592317a74f33354a50e95a10fb152bbeaf58ae1a69886a2e977a305bd0db4&o=",
    alt: 'Cheap car rental in Nahariyya'
  },
  {
    id: 'kafr-saba',
    name: 'Kafr Sābā',
    locations: '1 car rental location',
    price: '€ 52',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/138346390.jpg?k=a75ee053bda38e5b0588cd9b6ff6063b902f2d8c20c1c0b6c0c0ee51e40f1c86&o=",
    alt: 'Cheap car rental in Kafr Sābā'
  },
  {
    id: 'raananna',
    name: `Ra'ananna`,
    locations: '1 car rental location',
    price: '€ 71',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/964527.jpg?k=4c15e5ea721d62945c43057346aa73c9dbe3e74b3e46305b1ab3d9baeee90d7b&o=",
    alt: `Cheap car rental in Ra'ananna`
  },
  {
    id: 'qiryat-shemona',
    name: 'Qiryat Shemona',
    locations: '1 car rental location',
    price: '€ 36',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/421009.jpg?k=c2b19e2533478ca3fcfdb036d8c71b531171fe74c8ed805ae70370fdd18cc86a&o=",
    alt: 'Cheap car rental in Qiryat Shemona'
  }
];

const regionsInIsrael: Destination[] = [
  {
    id: 'tel-aviv-district',
    name: 'Tel Aviv District',
    locations: '34 car rental locations',
    price: '€ 43',
    image: "https://q-xx.bstatic.com/xdata/images/region/square100/70318.jpg?k=9aa4a664597cf96bce4e4ddb410ca457430230e16dd263ddfc6191d42e8db72a&o=",
    alt: 'Cheap car rental in Tel Aviv District'
  },
  {
    id: 'jerusalem-district',
    name: 'Jerusalem District',
    locations: '17 car rental locations',
    price: '€ 46',
    image: "https://q-xx.bstatic.com/xdata/images/region/square100/60962.jpg?k=ff09a151e24a9a1adc8ee3dcdc9294e065333dfea816a9df77c6886f1731e3a4&o=",
    alt: 'Cheap car rental in Jerusalem District'
  },
  {
    id: 'south-district',
    name: 'South District Israel',
    locations: '25 car rental locations',
    price: '€ 39',
    image: "https://q-xx.bstatic.com/xdata/images/region/square100/60320.jpg?k=109c5531a35fac9c7ee36a19bbcda8123b8ab83532991b554805ff56994edeab&o=",
    alt: 'Cheap car rental in South District Israel'
  },
  {
    id: 'north-district',
    name: 'North District Israel',
    locations: '19 car rental locations',
    price: '€ 37',
    image: "https://q-xx.bstatic.com/xdata/images/region/square100/70312.jpg?k=83f166c118ecd53cf5c1b164a521d96b65b7e0b53212518beda10bb039d39858&o=",
    alt: 'Cheap car rental in North District Israel'
  },
  {
    id: 'negev',
    name: 'Negev',
    locations: '10 car rental locations',
    price: '€ 39',
    image: "https://q-xx.bstatic.com/xdata/images/region/square100/50727.jpg?k=18a6c9a6aaf3490e76d43145f257d30cb898d21ceb365065931a90c06817348d&o=",
    alt: 'Cheap car rental in Negev'
  },
  {
    id: 'center-district',
    name: 'Center District Israel',
    locations: '13 car rental locations',
    price: '€ 40',
    image: "https://q-xx.bstatic.com/xdata/images/region/square100/64332.jpg?k=7072d4062534650f91ea0ab163934d99dd7afa7605a10611dbdc27fd423de632&o=",
    alt: 'Cheap car rental in Center District Israel'
  },
  {
    id: 'red-sea',
    name: 'Red Sea',
    locations: '7 car rental locations',
    price: '€ 46',
    image: "https://q-xx.bstatic.com/xdata/images/region/square100/51858.jpg?k=ec5bb9bb1e1a37c6991411ae67b725e5c4db34a4215877bc71f843d058dc8155&o=",
    alt: 'Cheap car rental in Red Sea'
  },
  {
    id: 'galilee',
    name: 'Galilee',
    locations: '7 car rental locations',
    price: '€ 47',
    image: "https://q-xx.bstatic.com/xdata/images/region/square100/72415.jpg?k=07c3a91c5f6ba79b6ded8152a8483903fef3613244676152230b2ee1e54fae49&o=",
    alt: 'Cheap car rental in Galilee'
  },
  {
    id: 'sea-of-galilee',
    name: 'Sea of Galilee',
    locations: '4 car rental locations',
    price: '€ 47',
    image: "https://q-xx.bstatic.com/xdata/images/region/square100/65008.jpg?k=86c8ed091c1df29b032ecf4ba40fca166918249e6c91863faf5bbe37b98b10aa&o=",
    alt: 'Cheap car rental in Sea of Galilee'
  }
];

const citiesWorldwide: Destination[] = [
  {
    id: 'el-segundo',
    name: 'El Segundo',
    locations: '105 car rental locations',
    price: '€ 46',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/845333.jpg?k=f47c325550e3ff69a17747251afb914ed336e44f882de776f264ad60e38562af&o=",
    alt: 'Cheap car rental in El Segundo'
  },
  {
    id: 'coolangatta',
    name: 'Coolangatta',
    locations: '31 car rental locations',
    price: '€ 46',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/763926.jpg?k=b8fb8903766db533a1ea71b1f2d32e6af2b4436cc0cbd294a7ce32625bc7e38e&o=",
    alt: 'Cheap car rental in Coolangatta'
  },
  {
    id: 'florence',
    name: 'Florence',
    locations: '73 car rental locations',
    price: '€ 65',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/942112.jpg?k=25bb6e222b397ee63850a1947e3c04a7729f9fd5c4950fe6169c5e0fda5a352b&o=",
    alt: 'Cheap car rental in Florence'
  },
  {
    id: 'madrid',
    name: 'Madrid',
    locations: '113 car rental locations',
    price: '€ 47',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981652.jpg?k=1da823463c80b1982ac147e70aaf251faeaa20bc1bd09831814426e3e17dd9db&o=",
    alt: 'Cheap car rental in Madrid'
  },
  {
    id: 'rome',
    name: 'Rome',
    locations: '175 car rental locations',
    price: '€ 53',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981618.jpg?k=a3df7ca94044eff85d7567609055b5605964835312ee3b8237c388f81c4be0b8&o=",
    alt: 'Cheap car rental in Rome'
  },
  {
    id: 'phoenix',
    name: 'Phoenix',
    locations: '91 car rental locations',
    price: '€ 47',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/976755.jpg?k=9393732a057dcf5a85687db3be404e40c9e4829a45f3fcb35dff63dc18743de3&o=",
    alt: 'Cheap car rental in Phoenix'
  },
  {
    id: 'horley',
    name: 'Horley',
    locations: '37 car rental locations',
    price: '€ 51',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/942880.jpg?k=241ffeac785a871c711fe2c178d2891755d752e17b0a4dd2feaf2054d35ccd66&o=",
    alt: 'Cheap car rental in Horley'
  },
  {
    id: 'pendik',
    name: 'Pendik',
    locations: '41 car rental locations',
    price: '€ 49',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/824201.jpg?k=d3a511d9ee6af84a5cb342bb85d8696f3732256d3a92361aecce23a10f5e4418&o=",
    alt: 'Cheap car rental in Pendik'
  },
  {
    id: 'milan',
    name: 'Milan',
    locations: '164 car rental locations',
    price: '€ 58',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981975.jpg?k=1138dfbc74d1b5905f952e3ec61c5d91f3afdd209526d5fb6fc2f48b150ecba8&o=",
    alt: 'Cheap car rental in Milan'
  },
  {
    id: 'jamaica',
    name: 'Jamaica',
    locations: '84 car rental locations',
    price: '€ 66',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/138346390.jpg?k=a75ee053bda38e5b0588cd9b6ff6063b902f2d8c20c1c0b6c0c0ee51e40f1c86&o=",
    alt: 'Cheap car rental in Jamaica'
  },
  {
    id: 'woodbridge',
    name: 'Woodbridge',
    locations: '33 car rental locations',
    price: '€ 50',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/138346390.jpg?k=a75ee053bda38e5b0588cd9b6ff6063b902f2d8c20c1c0b6c0c0ee51e40f1c86&o=",
    alt: 'Cheap car rental in Woodbridge'
  },
  {
    id: 'san-diego',
    name: 'San Diego',
    locations: '102 car rental locations',
    price: '€ 43',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/976722.jpg?k=913ea3edbe998126d628492a999328bc0edac37023abeeec51744253c85bda5c&o=",
    alt: 'Cheap car rental in San Diego'
  },
  {
    id: 'calgary',
    name: 'Calgary',
    locations: '44 car rental locations',
    price: '€ 56',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/653168.jpg?k=ceda450b4ea447e9d2f8d04bf6bcc061bcfd571d4f85dfb02002dc9d863732e1&o=",
    alt: 'Cheap car rental in Calgary'
  },
  {
    id: 'lisbon',
    name: 'Lisbon',
    locations: '82 car rental locations',
    price: '€ 46',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977233.jpg?k=63950c08afe8dc52194d609a60de94848aec8e88475798f58df35c5cc655129c&o=",
    alt: 'Cheap car rental in Lisbon'
  },
  {
    id: 'seville',
    name: 'Seville',
    locations: '54 car rental locations',
    price: '€ 46',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981535.jpg?k=4c310f7fc3981008509d0104bc8df5df45076e7b909aef6661f4975f4f8513b7&o=",
    alt: 'Cheap car rental in Seville'
  },
  {
    id: 'richmond',
    name: 'Richmond',
    locations: '48 car rental locations',
    price: '€ 54',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/653271.jpg?k=0b58e19803f5dc0a2911feff42b9d4c94cec51c15882a070f5a1f06c10b5e242&o=",
    alt: 'Cheap car rental in Richmond'
  },
  {
    id: 'newark',
    name: 'Newark',
    locations: '84 car rental locations',
    price: '€ 61',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/689911.jpg?k=54dde3edde8b308fae190783ffc82c5dd7b0a9b01bbeafd6f0b37e578112105d&o=",
    alt: 'Cheap car rental in Newark'
  },
  {
    id: 'lillestrom',
    name: 'Lillestrøm',
    locations: '30 car rental locations',
    price: '€ 86',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/969056.jpg?k=60314eb9b6a008a47cb2020b7d3ab54b981ccc2c1bc6a61109f04d908dd80364&o=",
    alt: 'Cheap car rental in Lillestrøm'
  },
  {
    id: 'florence-sc',
    name: 'Florence',
    locations: '65 car rental locations',
    price: '€ 80',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981582.jpg?k=05dbe6f38b3d340818501ffaa5897ed4f6c43a1d0daeba40e51f607c5d7aaca5&o=",
    alt: 'Cheap car rental in Florence'
  },
  {
    id: 'london',
    name: 'London',
    locations: '108 car rental locations',
    price: '€ 70',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977261.jpg?k=6e056b414cda72f979d7227aff6f5cb43035a30555649dce0292bae146ba4d57&o=",
    alt: 'Cheap car rental in London'
  },
  {
    id: 'malaga',
    name: 'Málaga',
    locations: '42 car rental locations',
    price: '€ 46',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981452.jpg?k=19eae6e8076a226a99f8ea211100f204b6c0f6fda6d1814b2449af444f891eeb&o=",
    alt: 'Cheap car rental in Málaga'
  },
  {
    id: 'naples',
    name: 'Naples',
    locations: '56 car rental locations',
    price: '€ 49',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981536.jpg?k=3737ded9e5d5aab1aa80c8df3380a8d28d8967ea451753b69ec965f794964389&o=",
    alt: 'Cheap car rental in Naples'
  },
  {
    id: 'alicante',
    name: 'Alicante',
    locations: '66 car rental locations',
    price: '€ 44',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981672.jpg?k=7ec47eca451e804bb213e5eec6a2a44703730b2c12802ae5344f32c5e432eb24&o=",
    alt: 'Cheap car rental in Alicante'
  },
  {
    id: 'montrouge',
    name: 'Montrouge',
    locations: '104 car rental locations',
    price: '€ 75',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/724802.jpg?k=27fdf383eb4e1f52c8f40950273576d01b92d3aeac23f58e603c12f8909a70bc&o=",
    alt: 'Cheap car rental in Montrouge'
  },
  {
    id: 'kahului',
    name: 'Kahului',
    locations: '57 car rental locations',
    price: '€ 47',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/680539.jpg?k=28428b1c1f5e71ec8d44952fc1ca084759e72764365cb7e84ad48a3944379a89&o=",
    alt: 'Cheap car rental in Kahului'
  },
  {
    id: 'paris',
    name: 'Paris',
    locations: '91 car rental locations',
    price: '€ 71',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977239.jpg?k=c2409c69613bc168e54e0c4930e1436a0f378d7fe40d9c94f4a03595e0f423a8&o=",
    alt: 'Cheap car rental in Paris'
  },
  {
    id: 'charlotte',
    name: 'Charlotte',
    locations: '71 car rental locations',
    price: '€ 41',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/976741.jpg?k=1fb700f43d6871ce2544f959a698c651713f3ff041d4caf0d7774f5a6d41093c&o=",
    alt: 'Cheap car rental in Charlotte'
  },
  {
    id: 'athens',
    name: 'Athens',
    locations: '40 car rental locations',
    price: '€ 50',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/971373.jpg?k=8ab3bac236f2b64230e74b50eca464353ce147966ce4ea9eb2c83cff22e70795&o=",
    alt: 'Cheap car rental in Athens'
  },
  {
    id: 'edinburgh',
    name: 'Edinburgh',
    locations: '16 car rental locations',
    price: '€ 64',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/976995.jpg?k=95fa559059ddaa11ce3a254f7791b7ba0157e601706ac1058e84c853e91879a5&o=",
    alt: 'Cheap car rental in Edinburgh'
  },
  {
    id: 'toronto',
    name: 'Toronto',
    locations: '42 car rental locations',
    price: '€ 32',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/971989.jpg?k=1e02f419fe4a28344bb98db67c4153ba6c9fb5b4837e2e038612cff9ea419c65&o=",
    alt: 'Cheap car rental in Toronto'
  },
  {
    id: 'preveza',
    name: 'Preveza',
    locations: '38 car rental locations',
    price: '€ 42',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/845284.jpg?k=c8c286eaad453e290571f06aaaf14f2df8c20d8d395957bffa16704bc002bb64&o=",
    alt: 'Cheap car rental in Preveza'
  },
  {
    id: 'porto',
    name: 'Porto',
    locations: '45 car rental locations',
    price: '€ 47',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/971982.jpg?k=b65c557258d14ccaf06765683a26d8f2bc5088d751af34e0986923daa72eab98&o=",
    alt: 'Cheap car rental in Porto'
  },
  {
    id: 'marseille',
    name: 'Marseille',
    locations: '71 car rental locations',
    price: '€ 73',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977275.jpg?k=a1e051fff2b47bc4fa23946ae918d67eeae9c2d86e649f3cfde2087ebfb6a489&o=",
    alt: 'Cheap car rental in Marseille'
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    locations: '41 car rental locations',
    price: '€ 58',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981982.jpg?k=48b5a9a560ff275cc487721d68e6c0a7aedfa23694ed5bb2ece7c56a1c39cc0c&o=",
    alt: 'Cheap car rental in Barcelona'
  },
  {
    id: 'parikia',
    name: 'Parikia',
    locations: '33 car rental locations',
    price: '€ 49',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/691139.jpg?k=fcfbeee48fcbb91d22adf86a3aa5bf9aaf3369601ad27697fa93cf717f92b2ca&o=",
    alt: 'Cheap car rental in Parikia'
  },
  {
    id: 'lyon',
    name: 'Lyon',
    locations: '84 car rental locations',
    price: '€ 71',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977276.jpg?k=795afe4b4617667121e1e4bee7e75c4c4c03aef9f17bc1422c3b7bfae9a6244d&o=",
    alt: 'Cheap car rental in Lyon'
  },
  {
    id: 'begles',
    name: 'Bègles',
    locations: '51 car rental locations',
    price: '€ 70',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/775150.jpg?k=79bd36a01e98afe0b6ea348890b820e021d5250d82b05b012bb47170d20c40ff&o=",
    alt: 'Cheap car rental in Bègles'
  },
  {
    id: 'morrisville',
    name: 'Morrisville',
    locations: '70 car rental locations',
    price: '€ 42',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/854344.jpg?k=a22ceadb7d5a250cd133648729c502ce60837d2e43e3584747a21764132968bc&o=",
    alt: 'Cheap car rental in Morrisville'
  },
  {
    id: 'melbourne',
    name: 'Melbourne',
    locations: '47 car rental locations',
    price: '€ 56',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977461.jpg?k=9cfeb186d6c4bd12a62d345759b5b11bd1f42ba6eb317dfd7cfad66bcd9cac6c&o=",
    alt: 'Cheap car rental in Melbourne'
  },
  {
    id: 'san-antonio',
    name: 'San Antonio',
    locations: '58 car rental locations',
    price: '€ 44',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/976729.jpg?k=d9f89929366ddab9d01c136efc46284b564597d08db1986278f3a948b9051ecc&o=",
    alt: 'Cheap car rental in San Antonio'
  },
  {
    id: 'college-park',
    name: 'College Park',
    locations: '10 car rental locations',
    price: '€ 37',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/138346390.jpg?k=a75ee053bda38e5b0588cd9b6ff6063b902f2d8c20c1c0b6c0c0ee51e40f1c86&o=",
    alt: 'Cheap car rental in College Park'
  },
  {
    id: 'adamantas',
    name: 'Adamantas',
    locations: '18 car rental locations',
    price: '€ 56',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/826032.jpg?k=c765b413f6280de3c6c4e4e16f6e30ae130eb7be25e846159e1776ab70336e82&o=",
    alt: 'Cheap car rental in Adamantas'
  },
  {
    id: 'santa-clara',
    name: 'Santa Clara',
    locations: '64 car rental locations',
    price: '€ 42',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/978701.jpg?k=2cb879366af473ac43ade4bf0c8d7edd292c689e8f024566df20d79cfcef21a9&o=",
    alt: 'Cheap car rental in Santa Clara'
  },
  {
    id: 'honolulu',
    name: 'Honolulu',
    locations: '40 car rental locations',
    price: '€ 41',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/976921.jpg?k=6191ab34809f88c4ed6087c62c3a9f73f37b2cca9ac2d718ffaa4e4c0175df5b&o=",
    alt: 'Cheap car rental in Honolulu'
  },
  {
    id: 'maragkas',
    name: 'Maragkas',
    locations: '29 car rental locations',
    price: '€ 53',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/138346390.jpg?k=a75ee053bda38e5b0588cd9b6ff6063b902f2d8c20c1c0b6c0c0ee51e40f1c86&o=",
    alt: 'Cheap car rental in Maragkas'
  },
  {
    id: 'new-york',
    name: 'New York',
    locations: '90 car rental locations',
    price: '€ 76',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977436.jpg?k=ee0baaf82d482fae02bcb8dda25be1abff1da43d187bbb26ae6b2f3c9b5f4e61&o=",
    alt: 'Cheap car rental in New York'
  },
  {
    id: 'monreale',
    name: 'Monreale',
    locations: '14 car rental locations',
    price: '€ 58',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/860025.jpg?k=84b2b7fb532b2b3fa1fadbca014b936a8387a2b445da0e975f6c306ce36b847a&o=",
    alt: 'Cheap car rental in Monreale'
  },
  {
    id: 'kenner',
    name: 'Kenner',
    locations: '58 car rental locations',
    price: '€ 46',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/845347.jpg?k=24517f839e8b3e5fddbf3b050bb3531d6425840abd41159dabbfe0dd34e300f7&o=",
    alt: 'Cheap car rental in Kenner'
  },
  {
    id: 'munich',
    name: 'Munich',
    locations: '113 car rental locations',
    price: '€ 77',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/976996.jpg?k=9b242616535be0dd80095abbd09930e5150dfacdeb1a61b375d17592645b21ee&o=",
    alt: 'Cheap car rental in Munich'
  },
  {
    id: 'zaragoza',
    name: 'Zaragoza',
    locations: '32 car rental locations',
    price: '€ 45',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981892.jpg?k=3e2d7f103649edeb886609b4e1ba1f45c47de03f4f1dd6b47e192ec0228c8c43&o=",
    alt: 'Cheap car rental in Zaragoza'
  },
  {
    id: 'calas',
    name: 'Calas',
    locations: '39 car rental locations',
    price: '€ 70',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/635453.jpg?k=497c43281374bd6db94ed83bbc878f37d62b706d5c423b7da984451d644c2eb3&o=",
    alt: 'Cheap car rental in Calas'
  },
  {
    id: 'chios',
    name: 'Chios',
    locations: '15 car rental locations',
    price: '€ 61',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/950207.jpg?k=44b4d7b61918a1600eaaef348ed0031287d4b270c5156aacdea0d8f9ca544bdf&o=",
    alt: 'Cheap car rental in Chios'
  },
  {
    id: 'martinsburg',
    name: 'Martinsburg',
    locations: '26 car rental locations',
    price: '€ 45',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/623319.jpg?k=fe75026df5981e1ac33cbfdb2bd066a8918283d445fab26e84da61596622e75f&o=",
    alt: 'Cheap car rental in Martinsburg'
  },
  {
    id: 'sydney',
    name: 'Sydney',
    locations: '24 car rental locations',
    price: '€ 51',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977458.jpg?k=c44825bafc9d3cefc524dc982c691aa5b97e6218761f2b26b811212806f1f508&o=",
    alt: 'Cheap car rental in Sydney'
  },
  {
    id: 'brussels',
    name: 'Brussels',
    locations: '28 car rental locations',
    price: '€ 73',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/972599.jpg?k=eb236dce54c15c8a0f4636c0ce8de0d10b5d6a11ef2f46c1361d51bc62df228d&o=",
    alt: 'Cheap car rental in Brussels'
  },
  {
    id: 'cheektowaga',
    name: 'Cheektowaga',
    locations: '35 car rental locations',
    price: '€ 56',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/951745.jpg?k=88b7e25dfc1fe1f582c6742972fefaf40bbd670ad9de00c848a615bf78518d16&o=",
    alt: 'Cheap car rental in Cheektowaga'
  },
  {
    id: 'nice',
    name: 'Nice',
    locations: '53 car rental locations',
    price: '€ 83',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977134.jpg?k=f72981058533df9990b494de60b7a9c529be414b9f3218d78ba79e62e8c8fa03&o=",
    alt: 'Cheap car rental in Nice'
  },
  {
    id: 'san-francisco',
    name: 'San Francisco',
    locations: '81 car rental locations',
    price: '€ 59',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/976712.jpg?k=8a79525adca81ab8b7d294e722e28f79fb86d503713fa74727abd83cf8249a7d&o=",
    alt: 'Cheap car rental in San Francisco'
  },
  {
    id: 'berlin',
    name: 'Berlin',
    locations: '143 car rental locations',
    price: '€ 74',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977235.jpg?k=d5cb9bc3faa7aea376ba38ae52e5eb3055d7932e715fc3728b5b27a9485436e9&o=",
    alt: 'Cheap car rental in Berlin'
  },
  {
    id: 'split',
    name: 'Split',
    locations: '25 car rental locations',
    price: '€ 61',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/638613.jpg?k=c2cb69afe86fe2051e6f8b50bfb0198d461358b420497c046a05136222634e6e&o=",
    alt: 'Cheap car rental in Split'
  },
  {
    id: 'dublin',
    name: 'Dublin',
    locations: '28 car rental locations',
    price: '€ 54',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/682069.jpg?k=14bfdddeba8202c2dfa95e7d5b2fd28b8a2051275c352529b51c76c4bead3c2c&o=",
    alt: 'Cheap car rental in Dublin'
  },
  {
    id: 'stockholm',
    name: 'Stockholm',
    locations: '43 car rental locations',
    price: '€ 71',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/685779.jpg?k=8774db3e8159799b859ca794fcb96ad2e35105627c017436efb68fc7a7afa319&o=",
    alt: 'Cheap car rental in Stockholm'
  },
  {
    id: 'bari',
    name: 'Bari',
    locations: '36 car rental locations',
    price: '€ 66',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981493.jpg?k=4d648162fe53ad253306229213d080fc3b33aab59f23592478d1cf259745cff8&o=",
    alt: 'Cheap car rental in Bari'
  },
  {
    id: 'gahanna',
    name: 'Gahanna',
    locations: '33 car rental locations',
    price: '€ 36',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/730234.jpg?k=6216111c1a999d66fa6042784d2dfc2c05c592108d6271166b83c87e55d7c77c&o=",
    alt: 'Cheap car rental in Gahanna'
  },
  {
    id: 'southaven',
    name: 'Southaven',
    locations: '44 car rental locations',
    price: '€ 42',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/812327.jpg?k=7c640ce56a202701f123bb2741657c669a38a8c87087f5395a3c688cc8694501&o=",
    alt: 'Cheap car rental in Southaven'
  },
  {
    id: 'cairns',
    name: 'Cairns',
    locations: '12 car rental locations',
    price: '€ 56',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977478.jpg?k=be2d825590e6274059b122585b4aa341075f210b59f3b4f104c8cf4ce3dedb4f&o=",
    alt: 'Cheap car rental in Cairns'
  },
  {
    id: 'strasbourg',
    name: 'Strasbourg',
    locations: '29 car rental locations',
    price: '€ 70',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977149.jpg?k=642b4e729a89549fdd1454b87c35128c50a2cfadccdcc2d1c00186d541b0941d&o=",
    alt: 'Cheap car rental in Strasbourg'
  },
  {
    id: 'rennes',
    name: 'Rennes',
    locations: '37 car rental locations',
    price: '€ 62',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/681863.jpg?k=f636e2eb0d3c92d6ab4ac549b5abc3619f12a82b7fe930dc6164f6264067d604&o=",
    alt: 'Cheap car rental in Rennes'
  },
  {
    id: 'nantes',
    name: 'Nantes',
    locations: '42 car rental locations',
    price: '€ 60',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/681821.jpg?k=c3ac5b9c1f7ba3ca19faf4155da9ca5f5987d6ba5c9969173dbe3afc0d2179fb&o=",
    alt: 'Cheap car rental in Nantes'
  },
  {
    id: 'shepherds-bush',
    name: 'Shepherds Bush',
    locations: '32 car rental locations',
    price: '€ 61',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/886924.jpg?k=af20c77bfcd2e656d7ca3f47a11243191f009507e36a6fa4c17c8648b4a13eff&o=",
    alt: 'Cheap car rental in Shephers Bush'
  },
  {
    id: 'ljubljana',
    name: 'Ljubljana',
    locations: '12 car rental locations',
    price: '€ 49',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/638104.jpg?k=25fbda64029464fc859dec99a4b217a1677159afc6989040da5bcceed0117d77&o=",
    alt: 'Cheap car rental in Ljubljana'
  },
  {
    id: 'bilbao',
    name: 'Bilbao',
    locations: '39 car rental locations',
    price: '€ 55',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981800.jpg?k=abbc183c5f0b0f7d60979c1788b98929cc8648b0cf60f8ad66ab01575fb0209a&o=",
    alt: 'Cheap car rental in Bilbao'
  },
  {
    id: 'dubai',
    name: 'Dubai',
    locations: '69 car rental locations',
    price: '€ 36',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977219.jpg?k=eb68fc1a70f25a5ddca0f4ed69203b9a30ed5ae08d5923ffc045ef366c12229b&o=",
    alt: 'Cheap car rental in Dubai'
  },
  {
    id: 'glasgow',
    name: 'Glasgow',
    locations: '19 car rental locations',
    price: '€ 58',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977006.jpg?k=ac5c2d78e10cad804f9469ab6accd18293bff5d67ec335f23a602be8e7649148&o=",
    alt: 'Cheap car rental in Glasgow'
  },
  {
    id: 'leduc',
    name: 'Leduc',
    locations: '16 car rental locations',
    price: '€ 39',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/940361.jpg?k=af20b762bb72f39612863917bd7cc0a391815a6c4810b84142b2885fddfbedf8&o=",
    alt: 'Cheap car rental in Leduc'
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    locations: '141 car rental locations',
    price: '€ 71',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/619746.jpg?k=ff577d4b01bf1332a711e09ad9b320b516b4cbfca9122d20d9dfc6a6e3fab9d2&o=",
    alt: 'Cheap car rental in Tokyo'
  },
  {
    id: 'bologna',
    name: 'Bologna',
    locations: '61 car rental locations',
    price: '€ 61',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981760.jpg?k=0a0c4cedf901e823461e3ed2ed5251c995ee6c64998d5471dd6bd8c347b83c5c&o=",
    alt: 'Cheap car rental in Bologna'
  },
  {
    id: 'granada',
    name: 'Granada',
    locations: '31 car rental locations',
    price: '€ 62',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981472.jpg?k=24c2b792e05381aba73b0cb6164de8ac2e47511151e7c8f5696e0db11ec40a63&o=",
    alt: 'Cheap car rental in Granada'
  },
  {
    id: 'toulouse',
    name: 'Toulouse',
    locations: '49 car rental locations',
    price: '€ 67',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977155.jpg?k=b410c8d5cb1eeee949ccfbf385db328883c667b57292622f359990913a2ea89d&o=",
    alt: 'Cheap car rental in Toulouse'
  },
  {
    id: 'hyeres',
    name: 'Hyères',
    locations: '36 car rental locations',
    price: '€ 64',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/681545.jpg?k=6d9b9e0f369ad6e3a7b036b0950bb169426d597fabfcb441806675a8880e7654&o=",
    alt: 'Cheap car rental in Hyères'
  },
  {
    id: 'lattes',
    name: 'Lattes',
    locations: '55 car rental locations',
    price: '€ 70',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/930998.jpg?k=ad2235c3ec4abd82294fc61858a3eac182708fd6af464bf2afd481371cfa6e39&o=",
    alt: 'Cheap car rental in Lattes'
  },
  {
    id: 'turin',
    name: 'Turin',
    locations: '45 car rental locations',
    price: '€ 53',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/981779.jpg?k=cebdc5bd01ce80cd8fdd740ed8f3e10019f8027d32ac5d9e7b839568aca7cef2&o=",
    alt: 'Cheap car rental in Turin'
  },
  {
    id: 'las-vegas',
    name: 'Las Vegas',
    locations: '75 car rental locations',
    price: '€ 49',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/977408.jpg?k=125215335ffab346e954ff91ddbf6e4d2f15812d3e3a51b654ccd29705cce852&o=",
    alt: 'Cheap car rental in Las Vegas'
  },
  {
    id: 'hafnarfjordur',
    name: 'Hafnarfjörður',
    locations: '28 car rental locations',
    price: '€ 109',
    image: "https://q-xx.bstatic.com/xdata/images/city/square100/970590.jpg?k=4ad38fe94a8e5cc68f103144ed93ee8308c8bd8ef1c6702911fdbc80fa482205&o=",
    alt: 'Cheap car rental in Hafnarfjörður'
  }
];

const airportsWorldwide: Destination[] = [
  {
    id: 'palma-airport',
    name: 'Palma de Mallorca Airport',
    locations: '48 car rental locations',
    price: '€ 31',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Palma de Mallorca Airport – PMI'
  },
  {
    id: 'malaga-airport',
    name: 'Malaga Airport',
    locations: '54 car rental locations',
    price: '€ 32',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Malaga Airport – AGP'
  },
  {
    id: 'ibiza-airport',
    name: 'Ibiza Airport',
    locations: '46 car rental locations',
    price: '€ 32',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Ibiza Airport – IBZ'
  },
  {
    id: 'faro-airport',
    name: 'Faro Airport',
    locations: '58 car rental locations',
    price: '€ 30',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Faro Airport – FAO'
  },
  {
    id: 'miami-airport',
    name: 'Miami International Airport',
    locations: '111 car rental locations',
    price: '€ 46',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Miami International Airport – MIA'
  },
  {
    id: 'milan-malpensa-airport',
    name: 'Milan Malpensa Airport',
    locations: '152 car rental locations',
    price: '€ 50',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Milan Malpensa Airport – MXP'
  },
  {
    id: 'orlando-airport',
    name: 'Orlando International Airport',
    locations: '116 car rental locations',
    price: '€ 39',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Orlando International Airport – MCO'
  },
  {
    id: 'dublin-airport',
    name: 'Dublin Airport',
    locations: '36 car rental locations',
    price: '€ 46',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Dublin Airport – DUB'
  },
  {
    id: 'menorca-airport',
    name: 'Menorca Airport',
    locations: '42 car rental locations',
    price: '€ 32',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Menorca Airport – MAH'
  },
  {
    id: 'brisbane-airport',
    name: 'Brisbane Airport',
    locations: '55 car rental locations',
    price: '€ 49',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Brisbane Airport – BNE'
  },
  {
    id: 'edinburgh-airport',
    name: 'Edinburgh Airport',
    locations: '46 car rental locations',
    price: '€ 61',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Edinburgh Airport – EDI'
  },
  {
    id: 'melbourne-airport',
    name: 'Melbourne Airport',
    locations: '30 car rental locations',
    price: '€ 50',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Melbourne Airport – MEL'
  },
  {
    id: 'munich-airport',
    name: 'Munich Airport',
    locations: '84 car rental locations',
    price: '€ 63',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Munich Airport – MUC'
  },
  {
    id: 'valencia-airport',
    name: 'Valencia Airport',
    locations: '59 car rental locations',
    price: '€ 32',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Valencia Airport – VLC'
  },
  {
    id: 'joao-paulo-airport',
    name: 'João Paulo II Airport',
    locations: '25 car rental locations',
    price: '€ 49',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at João Paulo II Airport – PDL'
  },
  {
    id: 'san-francisco-airport',
    name: 'San Francisco International Airport',
    locations: '82 car rental locations',
    price: '€ 51',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at San Francisco International Airport – SFO'
  },
  {
    id: 'thessaloniki-airport',
    name: 'Thessaloniki Airport',
    locations: '53 car rental locations',
    price: '€ 37',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Thessaloniki Airport – SKG'
  },
  {
    id: 'venice-airport',
    name: 'Venice Marco Polo Airport',
    locations: '85 car rental locations',
    price: '€ 56',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Venice Marco Polo Airport – VCE'
  },
  {
    id: 'lanzarote-airport',
    name: 'Lanzarote Airport',
    locations: '38 car rental locations',
    price: '€ 24',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Lanzarote Airport – ACE'
  },
  {
    id: 'zurich-airport',
    name: 'Zurich Airport',
    locations: '41 car rental locations',
    price: '€ 81',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Zurich Airport – ZRH'
  },
  {
    id: 'denver-airport',
    name: 'Denver International Airport',
    locations: '102 car rental locations',
    price: '€ 47',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Denver International Airport – DEN'
  },
  {
    id: 'milan-linate-airport',
    name: 'Milan Linate Airport',
    locations: '79 car rental locations',
    price: '€ 53',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Milan Linate Airport – LIN'
  },
  {
    id: 'auckland-airport',
    name: 'Auckland Airport',
    locations: '35 car rental locations',
    price: '€ 47',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Auckland Airport – AKL'
  },
  {
    id: 'split-airport',
    name: 'Split Airport',
    locations: '45 car rental locations',
    price: '€ 37',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Split Airport – SPU'
  },
  {
    id: 'frankfurt-airport',
    name: 'Frankfurt Airport',
    locations: '84 car rental locations',
    price: '€ 65',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Frankfurt Airport – FRA'
  },
  {
    id: 'malta-airport',
    name: 'Malta International Airport',
    locations: '24 car rental locations',
    price: '€ 26',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Malta International Airport – MLA'
  },
  {
    id: 'queenstown-airport',
    name: 'Queenstown Airport',
    locations: '29 car rental locations',
    price: '€ 53',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Queenstown Airport – ZQN'
  },
  {
    id: 'cairns-airport',
    name: 'Cairns Airport',
    locations: '31 car rental locations',
    price: '€ 58',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Cairns Airport – CNS'
  },
  {
    id: 'bilbao-airport',
    name: 'Bilbao Airport',
    locations: '49 car rental locations',
    price: '€ 40',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Bilbao Airport – BIO'
  },
  {
    id: 'fuerteventura-airport',
    name: 'Fuerteventura Airport',
    locations: '30 car rental locations',
    price: '€ 25',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Fuerteventura Airport – FUE'
  },
  {
    id: 'adelaide-airport',
    name: 'Adelaide Airport',
    locations: '23 car rental locations',
    price: '€ 45',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Adelaide Airport – ADL'
  },
  {
    id: 'chicago-airport',
    name: `Chicago O'Hare International Airport`,
    locations: '101 car rental locations',
    price: '€ 54',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: `Cheap car rental at Chicago O'Hare International Airport – ORD`
  },
  {
    id: 'dubrovnik-airport',
    name: 'Dubrovnik Airport',
    locations: '50 car rental locations',
    price: '€ 37',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Dubrovnik Airport – DBV'
  },
  {
    id: 'manchester-airport',
    name: 'Manchester Airport',
    locations: '43 car rental locations',
    price: '€ 51',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Manchester Airport – MAN'
  },
  {
    id: 'alghero-airport',
    name: 'Alghero Airport',
    locations: '47 car rental locations',
    price: '€ 51',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Alghero Airport – AHO'
  },
  {
    id: 'cancun-airport',
    name: 'Cancún International Airport',
    locations: '74 car rental locations',
    price: '€ 28',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Cancún International Airport – CUN'
  },
  {
    id: 'zaventem-airport',
    name: 'Zaventem Airport',
    locations: '32 car rental locations',
    price: '€ 57',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Zaventem Airport – BRU'
  },
  {
    id: 'tampa-airport',
    name: 'Tampa International Airport',
    locations: '79 car rental locations',
    price: '€ 37',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Tampa International Airport – TPA'
  },
  {
    id: 'glasgow-airport',
    name: 'Glasgow Airport',
    locations: '40 car rental locations',
    price: '€ 52',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Glasgow Airport – GLA'
  },
  {
    id: 'zadar-airport',
    name: 'Zadar Airport',
    locations: '45 car rental locations',
    price: '€ 34',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Zadar Airport – ZAD'
  },
  {
    id: 'dusseldorf-airport',
    name: 'Düsseldorf Airport',
    locations: '79 car rental locations',
    price: '€ 55',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Düsseldorf Airport – DUS'
  },
  {
    id: 'copenhagen-airport',
    name: 'Copenhagen Airport',
    locations: '30 car rental locations',
    price: '€ 81',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Copenhagen Airport – CPH'
  },
  {
    id: 'verona-airport',
    name: 'Verona Airport',
    locations: '75 car rental locations',
    price: '€ 53',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Verona Airport – VRN'
  },
  {
    id: 'stansted-airport',
    name: 'London Stansted Airport',
    locations: '38 car rental locations',
    price: '€ 50',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at London Stansted Airport – STN'
  },
  {
    id: 'atlanta-airport',
    name: 'Hartsfield-Jackson Airport',
    locations: '67 car rental locations',
    price: '€ 47',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Hartsfield-Jackson Airport – ATL'
  },
  {
    id: 'kefalonia-airport',
    name: 'Kefalonia Airport',
    locations: '44 car rental locations',
    price: '€ 46',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Kefalonia Airport – EFL'
  },
  {
    id: 'birmingham-airport',
    name: 'Birmingham Airport',
    locations: '34 car rental locations',
    price: '€ 50',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Birmingham Airport – BHX'
  },
  {
    id: 'portland-airport',
    name: 'Portland International Airport',
    locations: '65 car rental locations',
    price: '€ 39',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Portland International Airport – PDX'
  },
  {
    id: 'mykonos-airport',
    name: 'Mykonos Airport',
    locations: '44 car rental locations',
    price: '€ 48',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Mykonos Airport – JMK'
  },
  {
    id: 'stockholm-airport',
    name: 'Stockholm Arlanda Airport',
    locations: '28 car rental locations',
    price: '€ 62',
    image: "https://q-xx.bstatic.com/xdata/images/xphoto/square100/115473241.jpg?k=b4de1ee380fc464fe56edd0efdaa49f1973e3395dbf092eb8c9d38b1820f526f&o=",
    alt: 'Cheap car rental at Stockholm Arlanda Airport – ARN'
  }
];

export const destinationTabs: DestinationTab[] = [
  {
    id: 'cities-israel',
    label: 'Cities in Israel',
    destinations: citiesInIsrael
  },
  {
    id: 'regions-israel',
    label: 'Regions in Israel',
    destinations: regionsInIsrael
  },
  {
    id: 'cities-worldwide',
    label: 'Cities worldwide',
    destinations: citiesWorldwide
  },
  {
    id: 'airports-worldwide',
    label: 'Airports worldwide',
    destinations: airportsWorldwide
  }
] as const;
