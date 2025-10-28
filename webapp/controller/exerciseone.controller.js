sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("exerciseone.controller.exerciseone", {
        onInit() 
        {
        },       
        onSave: function () 
        {
        const name = this.byId("inp_name").getValue();
        const street = this.byId("inp_street").getValue();
        const number = this.byId("inp_no").getValue();
        const zip = this.byId("inp_zip").getValue();
        const city = this.byId("inp_city").getValue();
        const country = this.byId("sel_country").getSelectedItem().getText();

        // Show message 
        sap.m.MessageToast.show(`Saved: Name-${name}, Street/No-${street}/${number}, Zip/City-${zip}/${city}, Country-${country}`); 
        },
        
        onClear: function () 
        {
        this.byId("inp_name").setValue("");
        this.byId("inp_street").setValue("");
        this.byId("inp_no").setValue("");
        this.byId("inp_zip").setValue("");
        this.byId("inp_city").setValue("");
        this.byId("sel_country").setSelectedKey("");
        }

    });
});