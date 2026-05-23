# Magento v2

This is a Docker setup for Magento 2.x development.

## Setup

1. **Get Magento Authentication Keys:**
   - Visit https://marketplace.magento.com/customer/accessKeys/
   - Create or use existing access keys
   - Note your Public Key (username) and Private Key (password)

2. **Create auth.json:**
   - Create a file `auth.json` in this directory with your keys:
     ```json
     {
         "http-basic": {
             "repo.magento.com": {
                 "username": "your-public-key",
                 "password": "your-private-key"
             }
         }
     }
     ```

3. **Download Magento Source (Option 1 - Recommended):**
   - Run the container: `docker-compose up magento`
   - Exec into container: `docker exec -it autopilot-magento bash`
   - Inside container, create Magento in a temp directory:
     ```
     cd /tmp
     composer create-project --repository-url=https://repo.magento.com/ magento/project-community-edition magento-temp
     ```
   - Move the files to the web directory:
     ```
     cp -r /tmp/magento-temp/* /var/www/html/
     cp -r /tmp/magento-temp/.* /var/www/html/ 2>/dev/null || true
     rm -rf /tmp/magento-temp
     ```

4. **Or Download Manually (Option 2):**
   - Download Magento from https://magento.com/tech-resources/download
   - Extract the files into this directory

5. **Install Dependencies:**
   - Inside the container: `composer install --no-dev --optimize-autoloader`

6. **Database Setup:**
   - Magento uses the shared MySQL database
   - Create a database named `magento_db` in MySQL
   - Update database credentials in Magento's env.php or during web install

7. **Web Installation:**
   - Access http://localhost:8083
   - Follow the Magento web installer
   - Use database host: `mysql`, user: `autopilot`, password: `autopilot_pass`, database: `magento_db`

## Development

- Code changes are reflected immediately due to volume mounting
- Use `docker-compose logs magento` to view logs
- Restart with `docker-compose restart magento` if needed