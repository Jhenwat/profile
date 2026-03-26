import React, { useState } from 'react';
function Profile() {
const [profiles, setProfiles] = useState([]);
const [name, setName] = useState('');
const addProfile = () => {
setProfiles([...profiles, { id: Date.now(), name }]);
setName('');
};
const deleteProfile = (id) => {
setProfiles(profiles.filter(profile => profile.id !== id));
};
return (
<div>
<h2>Profile Management</h2>
<input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Name" />
<button onClick={addProfile}>Add Profile</button>
<ul>
{profiles.map(profile => (
<li key={profile.id}>
{profile.name} <button onClick={() => deleteProfile(profile.id)}>Delete</button>
</li>
))}
</ul>
</div>
);
}
export default Profile;