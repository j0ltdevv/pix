import { expect } from 'chai';

import { CreditsLotConsumption } from '../../../../../../src/organizational-entities/domain/credits/models/CreditsLotConsumption.js';

describe('Unit | Organizational Entities | Domain | Model | CreditsLotConsumption', function () {
  describe('constructor', function () {
    it('should instanciate a CreditsLotConsumption from given attributes', function () {
      // when
      const inputAttributes = {
        organizationLearnerId: 123,
        firstName: 'Bruce',
        lastName: 'Banner',
        deletedAt: null,
        consumedAt: new Date('2026-12-02'),
      };

      const expectedCreditsLotConsumption = {
        organizationLearnerId: 123,
        firstName: 'Bruce',
        lastName: 'Banner',
        deletedAt: null,
        consumedAt: new Date('2026-12-02'),
      };

      const result = new CreditsLotConsumption(inputAttributes);

      // then
      expect(result).to.deep.equal(expectedCreditsLotConsumption);
      expect(result).to.be.an.instanceOf(CreditsLotConsumption);
    });

    it('should return firstName and lastName as empty strings when deletedAt is provided', function () {
      // when
      const inputAttributes = {
        organizationLearnerId: 123,
        firstName: 'Bruce',
        lastName: 'Banner',
        deletedAt: new Date('2026-12-02'),
        consumedAt: new Date('2026-11-02'),
      };

      const expectedCreditsLotConsumption = {
        organizationLearnerId: 123,
        firstName: '',
        lastName: '',
        deletedAt: new Date('2026-12-02'),
        consumedAt: new Date('2026-11-02'),
      };

      const result = new CreditsLotConsumption(inputAttributes);

      // then
      expect(result).to.deep.equal(expectedCreditsLotConsumption);
      expect(result).to.be.an.instanceOf(CreditsLotConsumption);
    });
  });
});
