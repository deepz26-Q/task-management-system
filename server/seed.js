const sequelize = require('./config/database');
const User = require('./models/User');
const Task = require('./models/Task');
const bcrypt = require('bcryptjs');

const seedData = async () => {
    try {
        await sequelize.sync({ force: true });
        console.log('Database synced');

        // Create Users
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        const user1 = await User.create({
            username: 'john_doe',
            email: 'john@example.com',
            password: hashedPassword
        });

        const user2 = await User.create({
            username: 'jane_doe',
            email: 'jane@example.com',
            password: hashedPassword
        });

        console.log('Users created');

        // Create Tasks
        await Task.bulkCreate([
            {
                title: 'Complete Project Documentation',
                status: 'Completed',
                userId: user1.id
            },
            {
                title: 'Review Pull Request #42',
                status: 'In Progress',
                userId: user1.id
            },
            {
                title: 'Fix navigation bug',
                status: 'Todo',
                userId: user1.id
            },
            {
                title: 'Plan Sprint 5',
                status: 'Todo',
                userId: user1.id
            },
            {
                title: 'Update dependencies',
                status: 'In Progress',
                userId: user2.id
            }
        ]);

        console.log('Tasks created');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
