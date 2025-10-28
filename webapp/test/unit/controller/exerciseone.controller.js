/*global QUnit*/

sap.ui.define([
	"exerciseone/controller/exerciseone.controller"
], function (Controller) {
	"use strict";

	QUnit.module("exerciseone Controller");

	QUnit.test("I should test the exerciseone controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
