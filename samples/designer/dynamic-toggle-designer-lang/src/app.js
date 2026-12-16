import * as GC from "@grapecity-software/spread-sheets";
import "@grapecity-software/spread-sheets-tablesheet";
import "@grapecity-software/spread-excelio"
import "@grapecity-software/spread-sheets-charts"
import "@grapecity-software/spread-sheets-print"
import "@grapecity-software/spread-sheets-pdf"
import "@grapecity-software/spread-sheets-barcode"
import "@grapecity-software/spread-sheets-languagepackages"
import "@grapecity-software/spread-sheets-shapes"
import "@grapecity-software/spread-sheets-pivot-addon"
import "@grapecity-software/spread-sheets-designer-resources-en"
import "@grapecity-software/spread-sheets-designer"



let designer = new GC.Spread.Sheets.Designer.Designer("designer-container")
let spread = designer.getWorkbook()
let sheet = spread.getActiveSheet()

import resource from "./resources.js"

// resource是在切换为不同语言时，通过JSON.stringify(GC.Spread.Sheets.Designer.getResources())生成的
// 需注意生成此资源时要引入所有的包，包括三个付费插件（报表、透视表、甘特图），否则会报错
// 版本改变后，需要重新生成resource.js中的资源：JSON.stringify(GC.Spread.Sheets.Designer.getResources())
// 因为有中英两个版本，所以需要分别切换设计器到中文和英文，再获取上一步的语言资源，并复制到resource.js里面

document.querySelector("#ch").addEventListener("click", () => {
    GC.Spread.Common.CultureManager.culture("zh-cn");
    GC.Spread.Sheets.Designer.setResources(JSON.parse(resource.cn))
    let config = GC.Spread.Sheets.Designer.DefaultConfig;
    designer.setConfig(config);
});

document.querySelector("#en").addEventListener("click", () => {
    GC.Spread.Common.CultureManager.culture("en-us");
    GC.Spread.Sheets.Designer.setResources(JSON.parse(resource.en))
    let config = GC.Spread.Sheets.Designer.DefaultConfig;
    designer.setConfig(config);
});


