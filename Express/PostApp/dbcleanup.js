var res = db.users.deleteMany({username: /^verify[0-9]+$/});
print('removed test users: ' + res.deletedCount);
print('users now: ' + db.users.countDocuments() + ', posts now: ' + db.posts.countDocuments());
db.posts.find({}, {name: 1, post: 1}).forEach(function (p) { print(p.name + ' => ' + p.post); });
