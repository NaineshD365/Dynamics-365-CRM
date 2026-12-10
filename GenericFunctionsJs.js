var genricSDK = window.Sdk || {};
(function () {
    //Display Alert Message 
    this.displayMessage = function (message) {
        var alertStrings = {
            confirmButtonLabel: "Yes",
            text: message
        };
        Xrm.Navigation.openAlertDialog(alertStrings);
    }
    //Display Console Message
    this.writeToConsole = function (message) {
        if (typeof console != 'undefined') {
            console.log(message);
        }
    }
    //Set Lookup
    this.setLookup = function (id, name, entityType) {
        var lookupValue = new Array();
        lookupValue[0] = new Object();
        lookupValue[0].id = id; // GUID of the lookup id
        lookupValue[0].name = name; // Name of the lookup
        lookupValue[0].entityType = entityType; //Entity Type of the lookup entity
        return lookupValue
    }
    //check null or blank value 
    this.checkVarNullorUndefined = function (field) {
        if (field != null && field != undefined) {
            return true;
        }
        return false;
    }
    //Disbale Field
    this.DisableFormField = function (formContext, field, status) {
        if (formContext.getControl(field) != null && formContext.getControl(field) != undefined) {
            formContext.getControl(field).setDisabled(status);
        }
    }
    //Disbale Editable Grid Field
    this.DisableEditableGridField = function (formContext, field, status) {
        if(formContext.data.entity.attributes.getByName(field) != null && formContext.data.entity.attributes.getByName(field) != undefined) {
            formContext.data.entity.attributes.getByName(field).controls.getByIndex(0).setDisabled(status);
        }
    }
    //Visisble Field
    this.VisibleFormField = function (formContext, field, status) {
        if (formContext.getControl(field) != null && formContext.getControl(field) != undefined) {
            formContext.getControl(field).setVisible(status);
        }
    }

    //Visisble Section
    this.VisibleFormSection = function (formContext, tabName, sectionName, status) {
        if (formContext.ui.tabs.get(tabName) != null && formContext.ui.tabs.get(tabName) != undefined && formContext.ui.tabs.get(tabName).sections.get(sectionName) != null && formContext.ui.tabs.get(tabName).sections.get(sectionName) != undefined) {
            formContext.ui.tabs.get(tabName).sections.get(sectionName).setVisible(status);
        }
    }

    //Visisble Tab
    this.VisibleFormTab = function (formContext, tabName, status) {
        if (formContext.ui.tabs.get(tabName) != null && formContext.ui.tabs.get(tabName) != undefined) {
            formContext.ui.tabs.get(tabName).setVisible(status);
        }
    }


    //Mandate Field
    this.MandateFormField = function (formContext, field, status) {
        if (formContext.getAttribute(field) != null && formContext.getAttribute(field) != undefined) {
            formContext.getAttribute(field).setRequiredLevel(status);
        }
    }

    //check field null or undefined
    this.checkFieldNullorUndefined = function (formContext, field) {
        if (formContext.getAttribute(field) != null && formContext.getAttribute(field) != undefined) {
            return true;
        }
        return false;
    }
    this.getOptionsetValue = function (formContext, field) {
        if (formContext.getAttribute(field) != null && formContext.getAttribute(field) != undefined) {
            return formContext.getAttribute(field).getValue();
        }
        else {
            return null;
        }
    }
    this.getLookupValue = function (formContext, field) {
        if (formContext.getAttribute(field) != null && formContext.getAttribute(field) != undefined) {
            return formContext.getAttribute(field).getValue();
        }
        else {
            return null;
        }
    }
    this.getMoneyValue = function (formContext, field) {
        if (formContext.getAttribute(field) != null && formContext.getAttribute(field) != undefined) {
            return formContext.getAttribute(field).getValue();
        }
        else {
            return null;
        }
    }
    this.getDateValue = function (formContext, field) {
        if (formContext.getAttribute(field) != null && formContext.getAttribute(field) != undefined) {
            return formContext.getAttribute(field).getValue();
        }
        else {
            return null;
        }
    }
    this.getTextValue = function (formContext, field) {
        if (formContext.getAttribute(field) != null && formContext.getAttribute(field) != undefined) {
            return formContext.getAttribute(field).getValue();
        }
        else {
            return null;
        }
    }
    this.getNumberValue = function (formContext, field) {
        if (formContext.getAttribute(field) != null && formContext.getAttribute(field) != undefined) {
            return formContext.getAttribute(field).getValue();
        }
        else {
            return null;
        }
    }
    //check field null or undefined
    this.checkFieldValueNullorUndefined = function (formContext, field) {
        if (formContext.getAttribute(field) != null && formContext.getAttribute(field) != undefined && formContext.getAttribute(field).getValue() != null && formContext.getAttribute(field).getValue() != undefined) {
            return true;
        }
        return false;
    }
    //format guid without {}
    this.formatGUID = function (guid) {
        return guid.replace('{', '').replace('}', '');
    }
    //Format date
    this.formatDate = function (date) {
        var dd = date.getDate();
        var mm = date.getMonth() + 1; //January is 0!
        var yyyy = date.getFullYear();
        if (dd < 10) {
            dd = '0' + dd;
        }
        if (mm < 10) {
            mm = '0' + mm;
        }
        date = mm + '/' + dd + '/' + yyyy;
        return date;
    }
    //Start Date Validation
    this.startDateValidation = function (formContext, fieldStartDate, fieldEndDate) {
        var today = new Date();
        today.setHours(0, 0, 0, 0)
        var startDate = formContext.getAttribute(fieldStartDate).getValue();
        if (this.checkVarNullorUndefined(startDate)) {
            //			if (today.getTime() > startDate.getTime()) {
            //				//formContext.getControl(fieldStartDate).setNotification("Please Do Not Enter Past Date");
            //				//  executionContext.getEventArgs().preventDefault();
            //			}
            //			else {
            var endDate = formContext.getAttribute(fieldEndDate).getValue();
            if (this.checkVarNullorUndefined(endDate)) {
                if (endDate != null && endDate != undefined && startDate.getTime() >= endDate.getTime()) {
                    formContext.getControl(fieldStartDate).setNotification("Start Date should be less than end date");
                    // executionContext.getEventArgs().preventDefault();
                }
                else {
                    formContext.getControl(fieldStartDate).clearNotification();
                }
            }
            else {
                formContext.getControl(fieldStartDate).clearNotification();
            }
            //}
        }
        else {
            formContext.getControl(fieldStartDate).clearNotification();
        }
    }
    //End Date Validation
    this.endDateValidation = function (formContext, fieldStartDate, fieldEndDate) {
        var today = new Date();
        today.setHours(0, 0, 0, 0)
        // var formContext = executionContext.getFormContext();
        var startDate = formContext.getAttribute(fieldStartDate).getValue();
        var endDate = formContext.getAttribute(fieldEndDate).getValue();
        if (endDate != null && endDate != undefined) {
            //			if (today.getTime() >= endDate.getTime()) {
            //				//formContext.getControl(fieldEndDate).setNotification("Please Do Not Enter Past Date");
            //				// executionContext.getEventArgs().preventDefault();
            //			}
            //			else {
            if (startDate != null && startDate != undefined && startDate.getTime() >= endDate.getTime()) {
                formContext.getControl(fieldEndDate).setNotification("End Date should be gretter than start date");
                //  executionContext.getEventArgs().preventDefault();
            }
            else {
                formContext.getControl(fieldEndDate).clearNotification();
            }
            //			}
        }
        else {
            formContext.getControl(fieldEndDate).clearNotification();
        }
    }
    this.disableAllField = function (formContext) {
        try {
            formContext.ui.controls.forEach(function (control, index) {
                var controlType = control.getControlType();
                if (controlType != "iframe" && controlType != "webresource" && controlType != "subgrid") {
                    control.setDisabled(true);
                }
                else if (controlType === "iframe" || controlType === "webresource") {
                    control.setVisible(false);
                }
            });
        }
        catch (e) {
            genricSDK.displayMessage("disableAllField" + e.message);
        }
    }
    //validation
    this.phoneNumberValidation_UAE = function (field) {
        try {
            var patt = /^(?:\+971|00971|0)?(?:50|51|52|55|56|54|58|2|3|4|6|7|9)\d{7}$/;
            return patt.test(field);
        }
        catch (e) {
            genricSDK.displayMessage("disableAllField" + e.message);
        }
    }
    //validation
    this.phoneNumberValidation_SAUDI = function (field) {
        try {
            var patt = /^((?:[+?0?0?966]+)(?:\s?\d{2})(?:\s?\d{7}))$/;
            return patt.test(field);
        }
        catch (e) {
            genricSDK.displayMessage("disableAllField" + e.message);
        }
    }
	//validation
	this.phoneNumberValidation_BAHRAIN = function (field) {
        try {
            var patt = /^(?:\+973|00973|0)?[-\s\.]?[3]\d{9}$/;
            return patt.test(field);
        }
        catch (e) {
            genricSDK.displayMessage("disableAllField" + e.message);
        }
    }
    
    //validation for all conutries
	this.phoneNumberValidation = function (field) {
        try {
            var patt = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
            return patt.test(field);
        }
        catch (e) {
            genricSDK.displayMessage("phoneNumberValidation" + e.message);
        }
    }

	this.allowOnlyNumbers = function (field) {
        try {
            var patt = /^[0-9+-]+$/;
            return patt.test(field);
        }
        catch (e) {
            genricSDK.displayMessage("allowOnlyNumbers" + e.message);
        }
    }

    this.retrieveRecord = function (entityName, recordID, columns) {
        try {
            var req = new XMLHttpRequest();
            req.open("GET", Xrm.Page.context.getClientUrl() + "/api/data/v9.1/" + entityName + "(" + recordID + ")?$select=" + columns + "", false);
            req.setRequestHeader("OData-MaxVersion", "4.0");
            req.setRequestHeader("OData-Version", "4.0");
            req.setRequestHeader("Accept", "application/json");
            req.setRequestHeader("Content-Type", "application/json; charset=utf-8");
            req.setRequestHeader("Prefer", "odata.include-annotations=\"*\"");
            req.onreadystatechange = function () {
                if (this.readyState === 4) {
                    req.onreadystatechange = null;
                    if (this.status === 200) {
                        var result = JSON.parse(this.response);
                        return result;
                    }
                    else {
                        genricSDK.displayMessage("retrieveRecord - " + this.statusText);
                    }
                }
            };
            req.send();
        }
        catch (e) {
            genricSDK.displayMessage("retrieveRecord" + e.message);
        }
    }

    this.setFieldNotification = function (formContext, field, message) {
        try {

            if (formContext.getControl(field) != null && formContext.getControl(field) != undefined) {
                formContext.getControl(field).setNotification(message);
            }
            else {
                return null;
            }

        }
        catch (e) {
            genricSDK.displayMessage("setFormNotification" + e.message);
        }
    }

    this.clearFieldNotification = function (formContext, field) {
        try {
            if (formContext.getControl(field) != null && formContext.getControl(field) != undefined) {
                formContext.getControl(field).clearNotification();
            }
            else {
                return null;
            }
        }
        catch (e) {
            genricSDK.displayMessage("clearFieldNotification" + e.message);
        }
    }

    this.calculateDeductLeapYearDays = function (formContext, FromDate, ToDate) {
        try {
            var fromDate = formContext.getAttribute(FromDate).getValue();
            var toDate = formContext.getAttribute(ToDate).getValue();
            var days = null;
            if (genricSDK.checkVarNullorUndefined(fromDate) && genricSDK.checkVarNullorUndefined(toDate)) {
                var fromYear = fromDate.getFullYear();
                var toYear = toDate.getFullYear();
                for (var leapYear = fromYear; leapYear <= toYear; leapYear++) {
                    if ((leapYear % 4 === 0 && leapYear % 100 !== 0) || leapYear % 400 === 0) {
                        if (leapYear == fromYear) {
                            if (fromDate <= new Date(leapYear, 1, 29)) {
                                days++;
                            }
                        }
                        else if (leapYear == toYear) {
                            if (toDate >= new Date(leapYear, 1, 29)) {
                                days++;
                            }
                        }
                    }
                }
                if (leapYear != null) {
                    toDate.setDate(toDate.getDate() - days);
                    formContext.getAttribute(ToDate).setValue(toDate);
                }
            }

        }
        catch (e) {
            genricSDK.displayMessage("calculateDeductLeapYearDays : " + e.message);
        }
    }
    this.clearFormNotification = function (formContext, notificationUniqueId) {
        try {
            formContext.ui.clearFormNotification(notificationUniqueId);
        }
        catch (e) {
            genricSDK.displayMessage("clearFormNotification" + e.message);
        }
    }
    this.setFormNotification = function (formContext, message, level, uniqueId) {
        try {
            formContext.ui.setFormNotification(message, level, uniqueId);        
        }
        catch (e) {
            genricSDK.displayMessage("setFormNotification" + e.message);
        }
    }

}).call(genricSDK);
/* ================================================================
   Reusable Dynamics 365 / Dataverse Generic Library
   Use this modern API in future forms, grids, and ribbon buttons.
   ================================================================ */
(function (global) {
    "use strict";

    var D365 = global.D365Generic || {};

    function getFormContext(source) {
        if (!source) return null;
        if (typeof source.getFormContext === "function") return source.getFormContext();
        if (source.data && source.ui && typeof source.getAttribute === "function") return source;
        if (global.PrimaryControl) return global.PrimaryControl;
        return null;
    }

    function getControl(formContext, fieldName) {
        var control = formContext && formContext.getControl(fieldName);
        return control || null;
    }

    function getAttribute(formContext, fieldName) {
        var attribute = formContext && formContext.getAttribute(fieldName);
        return attribute || null;
    }

    function normaliseGuid(value) {
        return value ? String(value).replace(/[{}]/g, "") : null;
    }

    function getLookupId(value) {
        if (!value || !value[0]) return null;
        return normaliseGuid(value[0].id);
    }

    function createLookup(id, name, entityType) {
        if (!id) return null;
        return [{ id: "{" + normaliseGuid(id) + "}", name: name || "", entityType: entityType || "" }];
    }

    D365.Form = {
        getContext: getFormContext,
        registerOnLoad: function (executionContext, handler) {
            var formContext = getFormContext(executionContext);
            if (formContext && formContext.data) formContext.data.addOnLoad(handler);
            return function () {
                if (formContext && formContext.data) formContext.data.removeOnLoad(handler);
            };
        },
        registerOnSave: function (executionContext, handler) {
            var formContext = getFormContext(executionContext);
            if (formContext && formContext.data) formContext.data.entity.addOnSave(handler);
            return function () {
                if (formContext && formContext.data) formContext.data.entity.removeOnSave(handler);
            };
        },
        setMode: function (formContext, fieldNames, disabled, visible, required) {
            (fieldNames || []).forEach(function (fieldName) {
                var control = getControl(formContext, fieldName);
                var attribute = getAttribute(formContext, fieldName);
                if (control && typeof disabled === "boolean") control.setDisabled(disabled);
                if (control && typeof visible === "boolean") control.setVisible(visible);
                if (attribute && required) attribute.setRequiredLevel(required);
            });
        },
        setTabVisible: function (formContext, tabName, visible) {
            var tab = formContext && formContext.ui.tabs.get(tabName);
            if (tab) tab.setVisible(visible);
        },
        setSectionVisible: function (formContext, tabName, sectionName, visible) {
            var tab = formContext && formContext.ui.tabs.get(tabName);
            var section = tab && tab.sections && tab.sections.get(sectionName);
            if (section) section.setVisible(visible);
        },
        setFieldRequired: function (formContext, fieldName, level) {
            var attribute = getAttribute(formContext, fieldName);
            if (attribute) attribute.setRequiredLevel(level || "required");
        },
        getEntityName: function (formContext) {
            return formContext && formContext.data && formContext.data.entity
                ? formContext.data.entity.getEntityName() : null;
        },
        getEntityId: function (formContext) {
            return formContext && formContext.data && formContext.data.entity
                ? normaliseGuid(formContext.data.entity.getId()) : null;
        },
        save: function (formContext, saveOptions) {
            if (!formContext || !formContext.data || !formContext.data.entity) return Promise.resolve();
            return formContext.data.entity.save(saveOptions);
        },
        refresh: function (formContext, saveMode) {
            if (!formContext || !formContext.data) return Promise.resolve();
            return formContext.data.refresh(saveMode);
        }
    };

    D365.Field = {
        get: function (formContext, fieldName) {
            var attribute = getAttribute(formContext, fieldName);
            return attribute ? attribute.getValue() : null;
        },
        set: function (formContext, fieldName, value) {
            var attribute = getAttribute(formContext, fieldName);
            if (attribute) attribute.setValue(value);
        },
        isEmpty: function (formContext, fieldName) {
            var value = D365.Field.get(formContext, fieldName);
            return value === null || value === undefined || value === "";
        },
        lookupId: getLookupId,
        lookupName: function (value) {
            return value && value[0] ? value[0].name : null;
        },
        lookupEntity: function (value) {
            return value && value[0] ? value[0].entityType : null;
        },
        createLookup: createLookup,
        setDisabled: function (formContext, fieldName, disabled) {
            var control = getControl(formContext, fieldName);
            if (control) control.setDisabled(disabled);
        },
        setVisible: function (formContext, fieldName, visible) {
            var control = getControl(formContext, fieldName);
            if (control) control.setVisible(visible);
        },
        setNotification: function (formContext, fieldName, message, notificationId) {
            var control = getControl(formContext, fieldName);
            if (control) control.setNotification(message, notificationId || "d365generic");
        },
        clearNotification: function (formContext, fieldName, notificationId) {
            var control = getControl(formContext, fieldName);
            if (control) control.clearNotification(notificationId);
        },
        setValid: function (formContext, fieldName, isValid) {
            var attribute = getAttribute(formContext, fieldName);
            if (attribute) attribute.setIsValid(isValid);
        },
        addOnChange: function (formContext, fieldName, handler) {
            var attribute = getAttribute(formContext, fieldName);
            if (attribute) attribute.addOnChange(handler);
            return function () {
                if (attribute) attribute.removeOnChange(handler);
            };
        },
        focus: function (formContext, fieldName) {
            var control = getControl(formContext, fieldName);
            if (control) control.setFocus();
        }
    };

    D365.Subgrid = {
        getGrid: function (formContext, subgridName) {
            return getControl(formContext, subgridName);
        },
        setVisible: function (formContext, subgridName, visible) {
            var grid = D365.Subgrid.getGrid(formContext, subgridName);
            if (grid) grid.setVisible(visible);
        },
        refresh: function (formContext, subgridName) {
            var grid = D365.Subgrid.getGrid(formContext, subgridName);
            if (grid && grid.refresh) grid.refresh();
        },
        getSelectedIds: function (formContext, subgridName) {
            var grid = D365.Subgrid.getGrid(formContext, subgridName);
            if (!grid || !grid.getGrid || !grid.getGrid().getSelectedRows) return [];
            var selected = [];
            grid.getGrid().getSelectedRows().forEach(function (row) {
                selected.push(row.getData().entity.getEntityReference());
            });
            return selected;
        },
        addOnLoad: function (formContext, subgridName, handler) {
            var grid = D365.Subgrid.getGrid(formContext, subgridName);
            if (grid && grid.addOnLoad) grid.addOnLoad(handler);
            return function () {
                if (grid && grid.removeOnLoad) grid.removeOnLoad(handler);
            };
        }
    };

    D365.Dataverse = {
        retrieve: function (entityName, id, options) {
            return Xrm.WebApi.retrieveRecord(entityName, normaliseGuid(id), options || "");
        },
        retrieveMultiple: function (entityName, options) {
            return Xrm.WebApi.retrieveMultipleRecords(entityName, options || "");
        },
        create: function (entityName, data) {
            return Xrm.WebApi.createRecord(entityName, data);
        },
        update: function (entityName, id, data) {
            return Xrm.WebApi.updateRecord(entityName, normaliseGuid(id), data);
        },
        remove: function (entityName, id) {
            return Xrm.WebApi.deleteRecord(entityName, normaliseGuid(id));
        },
        executeAction: function (actionName, parameters) {
            var request = Object.assign({ getMetadata: function () {
                return { boundParameter: null, parameterTypes: {}, operationType: 0, operationName: actionName };
            } }, parameters || {});
            return Xrm.WebApi.online.execute(request);
        },
        getEnvironmentVariable: function (schemaName) {
            var safeName = String(schemaName).replace(/'/g, "''");
            return Xrm.WebApi.retrieveMultipleRecords(
                "environmentvariabledefinition",
                "?$select=defaultvalue&$expand=environmentvariablevalues($select=value)&$filter=schemaname eq '" + safeName + "'&$top=1"
            ).then(function (result) {
                var record = result.entities && result.entities[0];
                if (!record) return null;
                if (record.environmentvariablevalues && record.environmentvariablevalues.length) {
                    return record.environmentvariablevalues[0].value;
                }
                return record.defaultvalue || null;
            });
        }
    };

    D365.FetchXml = {
        encode: function (fetchXml) {
            return encodeURIComponent(fetchXml);
        },
        escapeValue: function (value) {
            return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
        },
        condition: function (attribute, operator, value, uitype) {
            var extra = uitype ? " uitype='" + uitype + "'" : "";
            if (value === null) return "<condition attribute='" + attribute + "' operator='" + operator + "' />";
            return "<condition attribute='" + attribute + "' operator='" + operator + "'" + extra + " value='" + D365.FetchXml.escapeValue(value) + "' />";
        },
        filter: function (conditions, type) {
            return "<filter type='" + (type || "and") + "'>" + conditions.join("") + "</filter>";
        },
        setLookupView: function (formContext, fieldName, options) {
            var control = getControl(formContext, fieldName);
            if (!control) return false;
            var viewId = options.viewId || "{" + (global.crypto && global.crypto.randomUUID
                ? global.crypto.randomUUID() : "00000000-0000-0000-0000-000000000001") + "}";
            var layoutXml = options.layoutXml || "<grid name='resultset' object='1' jump='" + options.primaryIdAttribute + "' select='1' icon='1' preview='1'><row name='result' id='" + options.primaryIdAttribute + "'><cell name='" + options.primaryNameAttribute + "' width='300' /></row></grid>";
            control.addCustomView(viewId, options.entityName, options.viewName || "Custom View", options.fetchXml, layoutXml, options.defaultView !== false);
            if (options.singleSelect !== undefined) control.setDefaultView(viewId);
            return true;
        }
    };

    D365.Dialog = {
        alert: function (text, title) {
            return Xrm.Navigation.openAlertDialog({ text: text, title: title || "" });
        },
        confirm: function (text, title) {
            return Xrm.Navigation.openConfirmDialog({ text: text, title: title || "Confirm" });
        },
        error: function (text, title) {
            return Xrm.Navigation.openErrorDialog({ message: text, details: title || "" });
        }
    };

    D365.Flow = {
        trigger: function (url, payload) {
            if (!url) return Promise.reject(new Error("Power Automate URL is required"));
            return fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload || {})
            }).then(function (response) {
                if (!response.ok) throw new Error("Power Automate request failed: " + response.status + " " + response.statusText);
                var contentType = response.headers && response.headers.get ? response.headers.get("content-type") : "";
                return contentType && contentType.indexOf("application/json") !== -1 ? response.json() : response.text();
            });
        },
        triggerByEnvironmentVariable: function (schemaName, payload) {
            return D365.Dataverse.getEnvironmentVariable(schemaName).then(function (url) {
                return D365.Flow.trigger(url, payload);
            });
        }
    };

    D365.Navigation = {
        openWebResource: function (webResourceName, data, width, height) {
            return Xrm.Navigation.openWebResource(webResourceName, {
                data: data || null,
                openInNewWindow: true,
                width: width || 1000,
                height: height || 700
            });
        },
        openRecord: function (entityName, id, formId) {
            var options = { target: 2, entityName: entityName, entityId: normaliseGuid(id) };
            if (formId) options.formId = formId;
            return Xrm.Navigation.openForm(options);
        },
        openUrl: function (url, target) {
            return Xrm.Navigation.openUrl(url, { target: target || 2 });
        },
        downloadBlob: function (blob, fileName) {
            var url = URL.createObjectURL(blob);
            var link = document.createElement("a");
            link.href = url;
            link.download = fileName || "download";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        },
        downloadBase64: function (base64, fileName, mimeType) {
            var binary = atob(base64);
            var bytes = new Uint8Array(binary.length);
            for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
            D365.Navigation.downloadBlob(new Blob([bytes], { type: mimeType || "application/octet-stream" }), fileName);
        }
    };

    D365.Validation = {
        isNumber: function (value) { return /^-?\d+(\.\d+)?$/.test(String(value)); },
        isInteger: function (value) { return /^-?\d+$/.test(String(value)); },
        isPhone: function (value) { return /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{3,15}$/.test(String(value).trim()); },
        isEmail: function (value) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim()); },
        allowOnlyDigits: function (value) { return /^\d+$/.test(String(value)); },
        dateRange: function (startDate, endDate) {
            if (!startDate || !endDate) return null;
            return (endDate.getTime() - startDate.getTime()) / 86400000;
        },
        compareDates: function (formContext, startField, endField) {
            var start = D365.Field.get(formContext, startField);
            var end = D365.Field.get(formContext, endField);
            if (!start || !end) return true;
            if (start.getTime() > end.getTime()) {
                D365.Field.setNotification(formContext, endField, "End date must be equal to or after the start date", "date-range");
                D365.Field.setValid(formContext, endField, false);
                return false;
            }
            D365.Field.clearNotification(formContext, endField, "date-range");
            D365.Field.setValid(formContext, endField, true);
            return true;
        }
    };

    D365.Utility = {
        formatGuid: normaliseGuid,
        escapeHtml: function (value) {
            var div = document.createElement("div");
            div.textContent = value == null ? "" : String(value);
            return div.innerHTML;
        },
        toNumber: function (value) {
            if (value === null || value === undefined || value === "") return null;
            var number = Number(String(value).replace(/,/g, ""));
            return isNaN(number) ? null : number;
        },
        addDays: function (date, days) {
            var result = new Date(date.getTime());
            result.setDate(result.getDate() + Number(days || 0));
            return result;
        },
        formatDate: function (date) {
            if (!(date instanceof Date) || isNaN(date.getTime())) return "";
            return date.toLocaleDateString();
        },
        debounce: function (callback, delay) {
            var timer;
            return function () {
                var context = this;
                var args = arguments;
                clearTimeout(timer);
                timer = setTimeout(function () { callback.apply(context, args); }, delay || 300);
            };
        },
        tryExecute: function (callback, errorCallback) {
            try { return callback(); }
            catch (error) {
                console.error("D365Generic error:", error);
                if (errorCallback) errorCallback(error);
                return null;
            }
        }
    };

    global.D365Generic = D365;
    global.NsquareDynamics = D365;
})(typeof window !== "undefined" ? window : this);
