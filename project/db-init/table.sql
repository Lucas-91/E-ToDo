CREATE TABLE user (
    ID INT NOT NULL AUTO_INCREMENT,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    firstname VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (ID)
);

CREATE TABLE todo (
    ID INT NOT NULL AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    due_time DATE NOT NULL,
    status ENUM('not started','todo', 'in progress', 'done') DEFAULT 'not started',
    user_id INT,
    FOREIGN KEY (user_id) REFERENCES user(ID),
    PRIMARY KEY (ID)
);

CREATE USER IF NOT EXISTS 'zachary'@'%' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON TodoList.* TO 'zachary'@'%';
FLUSH PRIVILEGES;

INSERT INTO  user (email, password, name, firstname)
VALUES ('ayme.morard@epitech.eu', 'drowssap', 'Morard', 'Ayme');

INSERT INTO  todo (title, description, due_time, user_id)
VALUES ('test', 'un todo juste pour faire un test', '2025-11-25', '1');