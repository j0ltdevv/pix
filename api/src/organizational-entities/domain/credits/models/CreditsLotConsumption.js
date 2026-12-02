export class CreditsLotConsumption {
  /**
   * @param {Object} params
   * @param {number} params.organizationLearnerId
   * @param {string} params.firstName
   * @param {string} params.lastName
   * @param {Date} params.deletedAt
   * @param {Date} params.consumedAt

   */
  #deletedAt;
  constructor({ organizationLearnerId, firstName, lastName, deletedAt, consumedAt }) {
    this.organizationLearnerId = organizationLearnerId;
    this.#deletedAt = deletedAt;
    this.firstName = this.#deletedAt ? '' : firstName;
    this.lastName = this.#deletedAt ? '' : lastName;
    this.consumedAt = consumedAt;
  }
}
