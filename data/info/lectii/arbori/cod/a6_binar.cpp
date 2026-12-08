#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("binar.in");
int n, st[101], dr[101];                // fiul stang / drept (0 = lipseste)

void preordine(int x)
{
    if (x == 0) return;
    cout << x << " ";
    preordine(st[x]);
    preordine(dr[x]);
}

void inordine(int x)
{
    if (x == 0) return;
    inordine(st[x]);
    cout << x << " ";
    inordine(dr[x]);
}

void postordine(int x)
{
    if (x == 0) return;
    postordine(st[x]);
    postordine(dr[x]);
    cout << x << " ";
}

int inaltime(int x)                     // arbore vid: -1, un nod: 0
{
    if (x == 0) return -1;
    int hs = inaltime(st[x]), hd = inaltime(dr[x]);
    return 1 + (hs > hd ? hs : hd);
}

int main()
{
    fin >> n;                           // radacina este nodul 1
    for (int i = 1; i <= n; i++) fin >> st[i] >> dr[i];
    int frunze = 0;
    for (int i = 1; i <= n; i++)
        if (st[i] == 0 && dr[i] == 0) frunze++;
    cout << "preordine: ";  preordine(1);  cout << "\n";
    cout << "inordine: ";   inordine(1);   cout << "\n";
    cout << "postordine: "; postordine(1); cout << "\n";
    cout << "inaltime: " << inaltime(1) << "\n";
    cout << "frunze: " << frunze << "\n";
    return 0;
}
