CREATE DATABASE IF NOT EXISTS wordpress_db;
GRANT ALL PRIVILEGES ON wordpress_db.* TO 'autopilot'@'%';

-- Add this for Drupal
CREATE DATABASE IF NOT EXISTS drupal;
GRANT ALL PRIVILEGES ON drupal.* TO 'autopilot'@'%';
CREATE DATABASE IF NOT EXISTS drupal_db;
GRANT ALL PRIVILEGES ON drupal_db.* TO 'autopilot'@'%';

-- Add this for Umbraco
CREATE DATABASE IF NOT EXISTS umbraco_db;
GRANT ALL PRIVILEGES ON umbraco_db.* TO 'autopilot'@'%';

-- Add this for Magento
CREATE DATABASE IF NOT EXISTS magento_db;
GRANT ALL PRIVILEGES ON magento_db.* TO 'autopilot'@'%';

FLUSH PRIVILEGES;
