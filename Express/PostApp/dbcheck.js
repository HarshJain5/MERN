printjson(db.users.getIndexes());
print('users=' + db.users.countDocuments() + ' posts=' + db.posts.countDocuments());
printjson(db.users.find({}, {username: 1, role: 1}).limit(5).toArray());
