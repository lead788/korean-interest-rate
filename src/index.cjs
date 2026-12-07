'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getLoanInterestRate: { path: "/rest/loan_interest_rate", method: "POST" },
	getIntlInterestRate: { path: "/rest/intl_interest_rate", method: "POST" },
};

/** 대출금리 조회 */
function getLoanInterestRate(input, options) {
	return request(OPS.getLoanInterestRate, input, options);
}

/** 국제금리 조회 */
function getIntlInterestRate(input, options) {
	return request(OPS.getIntlInterestRate, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getLoanInterestRate: bind(getLoanInterestRate),
		getIntlInterestRate: bind(getIntlInterestRate),
	};
}

module.exports = getLoanInterestRate;
module.exports.default = getLoanInterestRate;
Object.assign(module.exports, { getLoanInterestRate, getIntlInterestRate, createClient, ApickError });
