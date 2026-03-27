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

/**
 * Sends pure text to the printer. Useful for ESC/POS receipt printers.
 */
export async function sendTextData(printerName: string, text: string) {
    const qz = await connectQZ();
    const config = qz.configs.create(printerName);

    const data = [text];

    await qz.print(config, data);
}

/**
 * Sends the ESC/POS cut paper command.
 */
export async function cutPaper(printerName: string) {
    const qz = await connectQZ();
    const config = qz.configs.create(printerName);

    const data = [
        "\n\n\n\n\n\n\n\n",   // Feed a few lines before cutting so text isn't cut off
        "\x1D\x56\x00"  // ESC/POS cut paper command
    ];

    await qz.print(config, data);
}

/**
 * Sends text and then immediately cuts the paper in a single print job.
 */
export async function printTextAndCut(printerName: string, text: string) {
    const qz = await connectQZ();
    const config = qz.configs.create(printerName);

    const data = [
        "\x1B\x61\x01", // ESC a 1 -> Align Center
        "\x1D\x21\x11", // GS ! 11 -> Double width & double height for bigger text
        text,
        "\n",
        "\x1D\x21\x00", // GS ! 00 -> Reset text size back to normal
        "\x1B\x61\x00", // ESC a 0 -> Reset alignment to left
        "\n\n\n\n\n\n\n\n", // Feed extra lines (8 lines) so the receipt is long enough
        "\x1D\x56\x00"    // Cut
    ];

    await qz.print(config, data);
}
