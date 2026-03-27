import { connectQZ } from "./qz";

export async function printToTVS(printerName: string) {
    const qz = await connectQZ();

    const config = qz.configs.create(printerName); 

    const data = [
        "SIZE 100 mm,75 mm\n",
  "GAP 3 mm,0 mm\n",
  "CLS\n",

  // Title
  "TEXT 200,20,\"3\",0,1,1,\"PRODUCT NAME\"\n",

  // Barcode
  "BARCODE 200,60,\"128\",80,1,0,2,2,\"ABC123456\"\n",

  // Footer
  "TEXT 200,170,\"2\",0,1,1,\"Rs. 299\"\n",

  "PRINT 1\n",
  "\x1D\x56\x00" // ESC/POS cut paper command
    ];

    await qz.print(config, data);
}
