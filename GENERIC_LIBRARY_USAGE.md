# Reusable Dynamics 365 JS / Dataverse Generic Library

Upload `GenericFunctionsJs.js` as a shared Dynamics 365 web resource. All scripts can then use:

- `D365Generic.Form`
- `D365Generic.Field`
- `D365Generic.Subgrid`
- `D365Generic.Dataverse`
- `D365Generic.FetchXml`
- `D365Generic.Dialog`
- `D365Generic.Flow`
- `D365Generic.Navigation`
- `D365Generic.Validation`
- `D365Generic.Utility`

`NsquareDynamics` is also an alias for `D365Generic`.

## Form OnLoad

```javascript
function onLoad(executionContext) {
    var formContext = D365Generic.Form.getContext(executionContext);
    D365Generic.Form.setMode(formContext, ["name", "telephone1"], false, true, "required");
}
```

## Field OnChange

```javascript
function countryChanged(executionContext) {
    var formContext = D365Generic.Form.getContext(executionContext);

    D365Generic.Field.addOnChange(formContext, "address1_country", function (context) {
        var fc = D365Generic.Form.getContext(context);
        var country = D365Generic.Field.get(fc, "address1_country");
        D365Generic.Field.setVisible(fc, "address1_postalcode", !!country);
    });
}
```

## Dataverse CRUD

```javascript
D365Generic.Dataverse.retrieve("account", accountId, "?$select=name,emailaddress1")
    .then(function (record) { console.log(record); });

D365Generic.Dataverse.update("account", accountId, { name: "Updated Name" });
D365Generic.Dataverse.create("contact", { firstname: "John", lastname: "Doe" });
D365Generic.Dataverse.remove("contact", contactId);
```

## Custom lookup view

```javascript
var fetchXml = "<fetch>" +
    "<entity name='account'><attribute name='accountid'/><attribute name='name'/>" +
    D365Generic.FetchXml.filter([
        D365Generic.FetchXml.condition("statecode", "eq", 0)
    ]) +
    "</entity></fetch>";

D365Generic.FetchXml.setLookupView(formContext, "customerid", {
    entityName: "account",
    primaryIdAttribute: "accountid",
    primaryNameAttribute: "name",
    viewName: "Active Accounts",
    fetchXml: fetchXml,
    defaultView: true
});
```

## Environment variable and Power Automate

```javascript
D365Generic.Flow.triggerByEnvironmentVariable(
    "am_OrderIntegrationFlowURL",
    { recordId: D365Generic.Form.getEntityId(formContext) }
);
```

## Ribbon / command-bar action

```javascript
function myRibbonAction(PrimaryControl, selectedIds) {
    var formContext = D365Generic.Form.getContext(PrimaryControl);
    D365Generic.Dialog.confirm("Run this action?", "Confirmation").then(function (result) {
        if (!result.confirmed) return;

        var id = D365Generic.Form.getEntityId(formContext);
        D365Generic.Dataverse.update(
            D365Generic.Form.getEntityName(formContext),
            id,
            { statecode: 1 }
        ).then(function () {
            D365Generic.Dialog.alert("Action completed successfully.", "Success");
            D365Generic.Form.refresh(formContext, true);
        });
    });
}
```

## Notifications and validation

```javascript
D365Generic.Field.setNotification(formContext, "emailaddress1", "Enter a valid email.", "email-validation");
D365Generic.Field.clearNotification(formContext, "emailaddress1", "email-validation");

var valid = D365Generic.Validation.isEmail(D365Generic.Field.get(formContext, "emailaddress1"));
D365Generic.Field.setValid(formContext, "emailaddress1", valid);
```

## Download and open HTML templates

```javascript
D365Generic.Navigation.openWebResource("am_LeaseQuoteTemplate.html", "id=" + recordId);

D365Generic.Navigation.downloadBlob(pdfBlob, "Lease-Quote.pdf");
D365Generic.Navigation.downloadBase64(base64Text, "Agreement.pdf", "application/pdf");
```

## Subgrid and save

```javascript
D365Generic.Subgrid.refresh(formContext, "line_items");
D365Generic.Form.save(formContext);
```
