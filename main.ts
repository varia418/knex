require('dotenv').config()

const pg = require('knex')({
  client: 'pg',
  connection: process.env.PG_CONNECTION_STRING,
  searchPath: ['knex', 'public'],
});

const customerFullName = "Nhan Le";

const qb = pg("order").select()
  .leftJoin("customer", "order.customer_id", "customer.id")
  .where({ version: 2 })
  .andWhere(function () {
    this.where("has_account", false).orWhere("currency_code", "eur")
  }
  )
  .andWhereRaw("first_name || ' ' || last_name ilike ?", `%${customerFullName}%`)

const query = qb.toQuery();
const countQuery = qb.clone().count().toQuery()
console.log(query);
console.log(countQuery);


execute()

async function execute() {
  const data = await qb
  console.log(data);
}
