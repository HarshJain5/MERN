printjson(db.users.dropIndex('name_1'));
printjson(db.users.getIndexes().map(function (i) { return i.name; }));
