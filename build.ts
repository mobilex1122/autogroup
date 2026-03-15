import { argv } from "bun";
import { watch } from "fs";

const outputDir =  './build'

async function build() {
    console.log("Build...");
    await Bun.build({
      entrypoints: [
        './popup.html',
        './src/worker/background.ts',
      ],
    
      outdir: outputDir,
      naming: {
        // default values
        entry: '[name].[ext]',
        chunk: 'js/[name]-[hash].[ext]',
        asset: 'assets/[name]-[hash].[ext]',
      }
    });
    
    const file = Bun.file("./manifest.json");
    await Bun.write(outputDir+"/manifest.json", file);
    console.log("Done");
}

if (argv.includes("--watch")) {
  
    const watcher = watch(import.meta.dir + "/src", {recursive: true}, (event, filename) => {
      console.log(`Detected ${event} in ${filename}`);
      try {
          build();
      } catch (e) {
        console.error("Failed to Build.", e)
      }
    });
    build();
} else {
    await build();
}

