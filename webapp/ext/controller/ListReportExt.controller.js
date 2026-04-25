sap.ui.define([
   "sap/m/MessageToast"
], function(MessageToast) {
   'use strict';
 
   return {
           Preview: function(oEvent) {
               var that = this;
               that.getView().setBusy(true);
               for(var i=0 ; i<oEvent.getSource().getParent().getParent().getSelectedItems().length ; i++){
                   var Materialdocument = oEvent.getSource().getParent().getParent().getSelectedItems()[i].mAggregations.cells[0].mProperties.text;
                   
                   var sServiceUrl = "/sap/opu/odata/sap/ZSB_MATERIAL_TRANSFER";
                       var oModel = new sap.ui.model.odata.ODataModel(sServiceUrl, true);
                       oModel.read("/MATERIAL_TRANSFER(Materialdocument='"+ Materialdocument +"')",
                           {
                               success: function (oSuccess,oResponse) {
                                   that.printPreview(oSuccess.base64);
                                   that.getView().setBusy(false);
                                   //that.deleteForm(SupplierInvoice);
                               },
                               error: function (oError) {
                                   that.getView().setBusy(false);
                                   MessageBox.error("Error fetching PDF file.");
                               },
                           }
                       );
               }
           },
   
           deleteForm:function(mirodoc,miro_year){
               var sServiceUrl = "/sap/opu/odata/sap/ZSB_MATERIAL_TRANSFER";
                   var oModel = new sap.ui.model.odata.ODataModel(sServiceUrl, true);
                   oModel.read("/MATERIAL_TRANSFER(Materialdocument='"+Materialdocument+"')",
                       {
                           success: function (oSuccess,oResponse) {},
                           error: function (oError) {},
                       }
                   );
           },
   
           printPreview:function(data){
               var type = 'application/pdf';
               let blob = null;
               const blobURL = URL.createObjectURL( this.pdfBlobConversion(data, 'application/pdf'));
               const theWindow = window.open(blobURL);
               const theDoc = theWindow.document;
               const theScript = document.createElement('script');
               function injectThis() {
                   window.print();
               }
               theScript.innerHTML = 'window.onload = ${injectThis.toString()};';
               theDoc.body.appendChild(theScript);
           },
   
           //converts base64 to blob type for windows
           pdfBlobConversion:function(b64Data, contentType) {
                 contentType = contentType || '';
                 var sliceSize = 512;
                 b64Data = b64Data.replace(/^[^,]+,/, '');
                 b64Data = b64Data.replace(/\s/g, '');
                 var byteCharacters = window.atob(b64Data);
                 var byteArrays = [];
       
                 for ( var offset = 0; offset < byteCharacters.length; offset = offset + sliceSize ) {
                   var slice = byteCharacters.slice(offset, offset + sliceSize);
                   var byteNumbers = new Array(slice.length);
                   for (var i = 0; i < slice.length; i++) {
                     byteNumbers[i] = slice.charCodeAt(i);
                   }
       
                   var byteArray = new Uint8Array(byteNumbers);
                   byteArrays.push(byteArray);
                 }
                 var blob = new Blob(byteArrays, { type: contentType });
                 return blob;
               }
   };
});

// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/m/MessageToast",
//     "sap/m/MessageBox",
//     "sap/ui/model/odata/ODataModel"
// ], function (Controller, MessageToast, MessageBox, ODataModel) {
//     "use strict";
 
//     return  {
 
//         Preview: function (oEvent) {
//             var that = this;
//             that.getView().setBusy(true);
 
//             var selectedItems = oEvent.getSource().getParent().getParent().getSelectedItems();
 
//             selectedItems.forEach(function (item) {
 
//                 var Materialdocument = item.getCells()[0].getText();
 
//                 var sServiceUrl = "/sap/opu/odata/sap/ZSB_MATERIAL_TRANSFER";
//                 var oModel = new ODataModel(sServiceUrl, true);
 
//                 oModel.read("/MATERIAL_TRANSFER(Materialdocument='" + Materialdocument + "')", {
//                     success: function (oSuccess) {
//                         that.printPreview(oSuccess.base64_3);
//                         that.getView().setBusy(false);
//                     },
//                     error: function () {
//                         that.getView().setBusy(false);
//                         MessageBox.error("Error fetching PDF file.");
//                     }
//                 });
//             });
//         },
 
//         printPreview: function (data) {
//             const blobURL = URL.createObjectURL(this.pdfBlobConversion(data, 'application/pdf'));
//             const theWindow = window.open(blobURL);
//             theWindow.onload = function () {
//                 theWindow.print();
//             };
//         },
 
//         pdfBlobConversion: function (b64Data, contentType) {
//             var sliceSize = 512;
//             b64Data = b64Data.replace(/^[^,]+,/, '').replace(/\s/g, '');
//             var byteCharacters = window.atob(b64Data);
//             var byteArrays = [];
 
//             for (var offset = 0; offset < byteCharacters.length; offset += sliceSize) {
//                 var slice = byteCharacters.slice(offset, offset + sliceSize);
//                 var byteNumbers = Array.from(slice, c => c.charCodeAt(0));
//                 byteArrays.push(new Uint8Array(byteNumbers));
//             }
 
//             return new Blob(byteArrays, { type: contentType });
//         }
//     });
// });