import Api from './src/index'

export const $api = new Api()

export const $k = $api

$api.patient.getPatients(facilityId, doctorId, addressId, [body: {}], [opts: queryParams])